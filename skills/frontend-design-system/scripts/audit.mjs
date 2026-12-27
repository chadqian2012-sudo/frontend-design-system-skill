import { chromium } from 'playwright'
import axe from 'axe-core'
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const [target, output, flowPath] = process.argv.slice(2)
if (!target || !output) throw Error('node audit.mjs <URL or HTML file> <new output directory> [trusted local flow.mjs]')
const url = /^(https?|file):/i.test(target) ? new URL(target) : pathToFileURL(resolve(target))
const flow = flowPath ? await import(pathToFileURL(resolve(flowPath))) : {}
if (flowPath && typeof flow.exercise !== 'function') throw Error('A flow needs export async function exercise(page, capture)')
await mkdir(dirname(output), {recursive:true})
await mkdir(output)
const browser = await chromium.launch({ channel: process.env.UI_BROWSER || undefined })
const report = {
  browser: browser.version(), axe: axe.version, page: url.protocol === 'file:' ? url.pathname.split('/').pop() : url.origin + url.pathname,
  interactions: flowPath ? 'requested' : 'not run', visualReview: 'required', views: []
}

// Runs in the document. Intentional truncation and scrolling need a visual decision.
function geometry() {
  const root = document.documentElement
  const errors = [], review = []
  const label = el => el.localName + (el.id ? '#' + el.id : '.' + [...el.classList].join('.'))
  if (root.scrollWidth > root.clientWidth + 1) errors.push('document overflow ' + (root.scrollWidth - root.clientWidth) + 'px')
  if (!document.body.innerText.trim() && !document.querySelector('canvas,svg,img,video,iframe')) errors.push('empty page')
  const dialog = document.querySelector('dialog:modal')
  for (const el of (dialog || document.body).querySelectorAll('*')) {
    if (!(el instanceof HTMLElement) || !el.clientWidth || !el.clientHeight) continue
    const style = getComputedStyle(el)
    if (style.visibility !== 'visible' || style.opacity === '0') continue
    const box = el.getBoundingClientRect()
    if (box.width <= 1 || box.height <= 1) continue
    const dx = el.scrollWidth - el.clientWidth, dy = el.scrollHeight - el.clientHeight
    const scroll = ['scroll','auto']
    if (dx > 1 || (dy > 1 && ['hidden','clip'].includes(style.overflowY))) {
      const intentional = style.textOverflow === 'ellipsis' || style.webkitLineClamp !== 'none' || scroll.includes(style.overflowX)
      const message = label(el) + ' excess ' + Math.max(0,dx) + '×' + Math.max(0,dy) + 'px'
      if (intentional || !el.innerText.trim()) review.push(message)
      else errors.push(message)
    }
    if (!el.matches('button,a[href],input:not([type=hidden]),select,textarea,[role=button]') || el.matches(':disabled')) continue
    if (box.left < -1 || box.right > innerWidth + 1) review.push(label(el) + ' outside viewport')
    const x = box.left + box.width / 2, y = box.top + box.height / 2
    if (x < 0 || x >= innerWidth || y < 0 || y >= innerHeight) continue
    const hit = document.elementFromPoint(x, y)
    if (!el.contains(hit) && hit?.control !== el) review.push(label(el) + ' center covered by ' + (hit ? label(hit) : 'nothing'))
  }
  return {errors, review}
}

async function inspect(name, width, height, touch) {
  const view = {name, width, height, touch, states: [], errors: []}
  report.views.push(view)
  const context = await browser.newContext({viewport: {width, height}, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1})
  const page = await context.newPage()
  page.setDefaultTimeout(8000)
  page.on('pageerror', e => view.errors.push(e.message))
  page.on('console', msg => { if (msg.type() === 'error') view.errors.push(msg.text()) })
  page.on('response', res => { if (res.status() >= 400) view.errors.push(res.status() + ' ' + new URL(res.url()).pathname) })
  page.on('requestfailed', req => view.errors.push(req.failure()?.errorText + ' ' + new URL(req.url()).pathname))

  async function capture(state) {
    if (!/^[a-z0-9-]+$/i.test(state) || view.states.some(s => s.state === state)) throw Error('Use unique state names with letters, digits or dashes')
    await page.evaluate(() => document.fonts.ready.then(() => null))
    const shot = name + '-' + state + '.png'
    await page.screenshot({path:join(output,shot), fullPage:true, animations:'disabled'})
    const result = {state, shot, viewport:page.viewportSize(), ...await page.evaluate(geometry)}
    view.states.push(result)
    if (touch && await page.evaluate(() => innerWidth) !== result.viewport.width) result.errors.push('unexpected mobile viewport, check viewport meta and fixed widths')
    await page.evaluate(axe.source)
    const checks = await page.evaluate(async () => {
      const {violations, incomplete} = await window.axe.run(document, {
        // Browsers cannot fetch file: stylesheets a second time via XMLHttpRequest.
        preload: location.protocol === 'file:' ? {assets:['media']} : true,
        runOnly: {type:'tag', values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}
      })
      const summary = rules => rules.map(rule => ({id:rule.id, targets:rule.nodes.map(n => n.target.join(' '))}))
      return {violations:summary(violations), incomplete:summary(incomplete)}
    })
    result.errors.push(...checks.violations)
    result.review.push(...checks.incomplete)
  }

  try {
    await page.goto(url.href, {waitUntil:'load', timeout:30000})
    await flow.ready?.(page)
    await capture('initial')
    if (flowPath) {
      await flow.exercise(page, capture)
      view.flow = 'completed'
    }
    if (name === 'desktop') {
      const breakpoints = flow.breakpoints ?? await page.evaluate(() => {
        const style = getComputedStyle(document.documentElement)
        return [...style].filter(k => k.startsWith('--ui-bp-')).map(k => parseFloat(style.getPropertyValue(k)))
      })
      view.sweep = []
      for (const w of new Set([320, ...breakpoints.flatMap(n => [n - 1, n, n + 1])])) {
        await page.setViewportSize({width:w, height})
        await page.goto(url.href, {waitUntil:'load', timeout:30000})
        await flow.ready?.(page)
        await page.evaluate(() => document.fonts.ready.then(() => null))
        const check = {width:w, ...await page.evaluate(geometry)}
        view.sweep.push(check)
        if (check.errors.length) await page.screenshot({path:join(output,'width-' + w + '.png'), fullPage:true})
      }
    }
  } catch (error) {
    view.errors.push(String(error))
    if (!page.isClosed()) await page.screenshot({path:join(output,name + '-failure.png'), timeout:5000})
  } finally {
    await context.close()
  }
  const all = [view, ...view.states, ...(view.sweep ?? [])]
  const count = all.flatMap(x => x.errors).length
  if (count) process.exitCode = 1
  console.log(name, 'errors', count, 'review', all.flatMap(x => x.review || []).length)
}

try {
  for (const args of [['desktop',1440,900,false], ['laptop',1280,720,false], ['tablet',768,1024,true], ['mobile',390,844,true]]) await inspect(...args)
} finally {
  await browser.close()
  await writeFile(join(output,'report.json'), JSON.stringify(report,null,2) + '\n')
}
