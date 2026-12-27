import assert from 'node:assert/strict'
import { text } from 'node:stream/consumers'

export async function ready(page) {
  await page.getByRole('heading', {name:/北岬一号/}).waitFor()
}

export async function exercise(page, capture) {
  const touch = await page.evaluate(() => matchMedia('(pointer:coarse)').matches)
  const activate = button => touch ? button.tap() : button.click()
  const byName = name => page.getByRole('button', {name})
  const search = page.getByRole('searchbox')
  const status = page.getByRole('combobox')
  const rows = page.locator('tbody tr')
  assert.equal(await rows.count(), 6)
  await page.keyboard.press('Tab')
  assert.ok(await byName('导出 CSV').evaluate(el => el.matches(':focus-visible') && getComputedStyle(el).outlineStyle !== 'none'))

  await activate(byName(/B-04/))
  assert.equal(await page.locator('.axis div').last().innerText(), '12:35')
  await activate(byName(/B-05/))
  assert.equal(await page.locator('#wave').innerText(), '2.16 m')
  await activate(byName('7 天'))
  assert.match(await page.getByRole('img').getAttribute('aria-label'), /灯塔东侧近7 天/)
  await activate(byName('查看详情'))
  const modal = page.getByRole('dialog')
  assert.ok(await modal.isVisible())
  assert.match(await modal.innerText(), /灯塔东侧/)
  await page.keyboard.press('Escape')
  assert.ok(await byName('查看详情').evaluate(el => el === document.activeElement))

  await status.selectOption({label:'离线'})
  await search.fill('b-04')
  assert.equal(await rows.count(), 1)
  assert.match(await rows.innerText(), /南礁二号/)
  const pending = page.waitForEvent('download')
  await activate(byName('导出 CSV'))
  const download = await pending
  const csv = await text(await download.createReadStream())
  assert.equal(csv.split(/\r?\n/).length, 2)
  assert.match(csv, /B-04,南礁二号,离线,1\.25,24\.6,64,12:35/)
  const open = byName('查看南礁二号详情')
  if (touch) await open.tap()
  else await open.press('Enter')
  assert.ok(await modal.isVisible())
  assert.match(await modal.innerText(), /12:35/)
  await capture('details')
  await activate(byName('关闭详情'))
  assert.ok(await open.evaluate(el => el === document.activeElement))
  await search.fill('不存在的浮标-012345678901234567890123456789')
  assert.equal(await rows.count(), 0)
  assert.ok(await byName('导出 CSV').isDisabled())
  await activate(byName('清除筛选'))
  assert.equal(await rows.count(), 6)
  assert.equal(await search.inputValue(), '')
  assert.equal(await status.inputValue(), '全部状态')

  if (page.viewportSize().width === 390) {
    await page.setViewportSize({width:320, height:844})
    await page.evaluate(() => document.documentElement.style.fontSize = '200%')
    await activate(byName(/B-01/))
    await activate(byName('24 小时'))
    await capture('large-text')
  }
}
