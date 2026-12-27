const $ = selector => document.querySelector(selector)
const stations = [
  { id:'B-01', name:'北岬一号', x:31, y:32, wave:1.86, temp:23.8, power:92, time:'14:00' },
  { id:'B-02', name:'东堤外海', x:60, y:21, wave:1.42, temp:24.1, power:86, time:'13:59' },
  { id:'B-03', name:'白沙浅滩', x:17, y:65, wave:0.78, temp:25.2, power:74, time:'13:58' },
  { id:'B-04', name:'南礁二号', x:47, y:59, wave:1.25, temp:24.6, power:64, time:'12:35', offline:true },
  { id:'B-05', name:'灯塔东侧', x:82, y:49, wave:2.16, temp:23.4, power:97, time:'14:00' },
  { id:'B-06', name:'东湾航道', x:68, y:81, wave:1.68, temp:24.0, power:81, time:'13:58' }
]
const status = s => s.offline ? '离线' : '在线'
const nameTag = s => `${s.name}<span class="id">${s.id}</span>`
const fields = s => [s.id, s.name, status(s), s.wave.toFixed(2), s.temp.toFixed(1), s.power, s.time]
const periods = [...document.querySelectorAll('.period button')]
const online = stations.filter(s => !s.offline).length
$('#summary').innerHTML = `<span class="status">${online} 座在线</span><span class="status off">${stations.length - online} 座离线</span>`

// Idealized depth bands for the fictional bay. Marker coordinates are percentages.
const colors = ['#001141','#001d6c','#002987','#0034ad','#0043ce','#075bea','#4589ff']
let bands = ''
for (let i = 0; i < 43; i++) {
  const x = 820 - i * 21
  const d = `M${x} -20 q-34 76 -128 103 t-93 108 q32 56 -90 163 H-400 V-20 Z`
  bands += `<path d="${d}" fill="${colors[Math.floor(i / 7)]}" stroke="#a6c8ff" stroke-opacity=".34" stroke-width=".8"/>`
}
$('#contours').innerHTML = bands + `<path fill="#a6c8ff" d="M0 0H187l-17 14-45 13-18 15-30 6-23 25-13 31 6 11-22 21L0 149Z"/>
  <path fill="#78a9ff" d="m86 80 10-15 20-4 14 4-9 12-28 12zM25 185l19-14 10 6-7 12-20 5z"/>`
$('#markers').innerHTML = stations.map(s => `<button class="pin ${s.offline ? 'off' : ''}" style="left:${s.x}%;top:${s.y}%" aria-label="${s.id} ${s.name}，${status(s)}"><span>${s.id}</span></button>`).join('')

let current = stations[0]
const pins = [...document.querySelectorAll('.pin')]
const search = $('input')
const filter = $('select')
const matching = () => stations.filter(s => (!filter.selectedIndex || status(s) === filter.value) &&
  (s.name + s.id).toLowerCase().includes(search.value.trim().toLowerCase()))

function renderTable() {
  const rows = matching()
  $('#total').textContent = rows.length
  $('#empty').hidden = rows.length > 0
  $('#download').disabled = !rows.length
  $('tbody').innerHTML = rows.map(s => `<tr class="${s === current ? 'selected' : ''}">
    <td>${nameTag(s)}</td><td><span class="status ${s.offline ? 'off' : ''}">${status(s)}</span></td>
    <td>${s.wave.toFixed(2)}</td><td class="temp">${s.temp.toFixed(1)}</td>
    <td class="power"><span class="meter"><i style="width:${s.power}%"></i></span>${s.power}%</td>
    <td class="last">${s.time}</td>
    <td class="action"><button aria-label="查看${s.name}详情">
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m5 3 5 5-5 5"/></svg>
    </button></td></tr>`).join('')
  document.querySelectorAll('.action button').forEach((b,i) => b.onclick = () => showDetails(rows[i]))
}

function plot(weekly) {
  periods.forEach((button,i) => button.setAttribute('aria-pressed', i === Number(weekly)))
  const data = weekly
    ? [0.62,0.72,0.56,0.79,0.85,1.05,1.02,0.82,0.63,0.8,1.14,1.29,1.1,0.89,0.85,0.57,0.39,0.55,0.6,0.74,0.67,0.71,0.83,0.86,1]
    : [0.55,0.51,0.62,0.75,0.69,0.77,0.85,1.04,0.89,0.84,0.7,0.65,0.82,0.75,0.91,1.1,1.24,1.2,1.03,0.99,0.86,0.8,0.91,1.09,1]
  const points = data.map((v,i) => [i * 20, 120 - v * current.wave * 40])
  const path = 'M' + points.join(' L')
  const [hour, minute] = current.time.split(':')
  const ticks = weekly ? ['6/12','6/14','6/16','6/18'] : [0,6,12,18,24].map(offset =>
    String((Number(hour) + offset) % 24).padStart(2, '0') + ':' + minute)
  const chart = $('#plot')
  chart.setAttribute('aria-label', `${current.name}近${weekly ? '7 天' : '24 小时'}波高，范围 ${(Math.min(...data)*current.wave).toFixed(2)} 至 ${(Math.max(...data)*current.wave).toFixed(2)} 米`)
  chart.innerHTML = `<svg viewBox="0 0 480 120" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="fill" x2="0" y2="1"><stop stop-color="#0f62fe" stop-opacity=".24"/><stop offset="1" stop-color="#0f62fe" stop-opacity=".02"/></linearGradient></defs>
    <path d="M0 0H480M0 40H480M0 80H480M0 120H480" stroke="var(--ui-line)" vector-effect="non-scaling-stroke"/>
    <path d="${path} V120H0Z" fill="url(#fill)"/>
    <path d="${path}" stroke="var(--ui-primary)" stroke-width="2.4" vector-effect="non-scaling-stroke" fill="none"/>
    </svg>${[3,2,1,0].map((n,i) => `<span style="top:calc((100% - 34px) * ${i} / 3 - 2px)">${n}</span>`).join('')}
    <div class="axis">${ticks.map(t => `<div>${t}</div>`).join('')}</div>`
}

function selectStation(s) {
  current = s
  pins.forEach((pin,i) => pin.setAttribute('aria-pressed', stations[i] === s))
  $('#active').innerHTML = nameTag(s)
  $('.metric .muted').textContent = s.offline ? '离线前波高 · ' + s.time : '有效波高'
  $('#wave').innerHTML = `${s.wave.toFixed(2)} <small>m</small>`
  plot(periods[1].getAttribute('aria-pressed') === 'true')
  renderTable()
}

function showDetails(s) {
  $('#dialog-title').innerHTML = nameTag(s)
  const values = [status(s), s.wave.toFixed(2)+' m', s.temp.toFixed(1)+' °C', s.power+'%', '06-18 '+s.time]
  $('dl').innerHTML = ['状态','有效波高','水温','剩余电量','最近上报'].map((label,i) =>
    `<dt>${label}</dt><dd>${values[i]}</dd>`).join('')
  $('dialog').showModal()
}

pins.forEach((pin,i) => pin.onclick = () => selectStation(stations[i]))
periods.forEach((b,i) => b.onclick = () => plot(i === 1))
$('#details').onclick = () => showDetails(current)
search.oninput = filter.onchange = renderTable
$('#reset').onclick = () => {
  search.value = ''
  filter.selectedIndex = 0
  renderTable()
  search.focus()
}
$('#download').onclick = () => {
  const records = ['编号,浮标名称,状态,波高(m),水温(°C),电量(%),最近上报', ...matching().map(s => fields(s).join(','))]
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob(['\uFEFF', records.join('\r\n')], {type:'text/csv;charset=utf-8'}))
  a.download = 'buoys-2026-06-18.csv'
  a.click()
  URL.revokeObjectURL(a.href)
}
selectStation(current)
