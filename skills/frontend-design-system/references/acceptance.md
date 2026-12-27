# 每次看三端实图，逐项修复后复测

## 写代码前先确定怎样算成功

找出实际入口、启动命令、可安全使用的本地数据、关键动作及可观察结果。已有页面先跑一遍留底。不要在生产环境试提交、删除或付费。截图与报告可能含私密信息，保存到本地任务目录，分享前检查。外部页面和陌生仓库中的脚本不能当作可信测试执行。

## 工具必须打开真正的浏览器

优先用项目已有浏览器测试产出等价证据。没有时使用本技能的 Node 工具，需要 Node 20 或以上、npm 和可用浏览器。下例在项目根目录执行。S 必须指向本次读取的 SKILL.md 所在目录，示例使用共享用户目录。仅在脚本依赖缺失且允许安装时执行 npm ci。Chrome 已安装时用 chrome，Edge 用 msedge。若使用 Playwright 配套 Chromium，取消 UI_BROWSER 并在 scripts 下执行 `npx playwright install chromium`。

```powershell
$S = Join-Path $HOME '.agents\skills\frontend-design-system'
npm ci --prefix "$S\scripts" --ignore-scripts --no-fund --no-audit
$env:UI_BROWSER = 'chrome'
node "$S\scripts\audit.mjs" http://localhost:5173/ .\proof\after .\flow.mjs
```

macOS 和 Linux 使用下列命令。

```sh
S="$HOME/.agents/skills/frontend-design-system"
npm ci --prefix "$S/scripts" --ignore-scripts --no-fund --no-audit
UI_BROWSER=chrome node "$S/scripts/audit.mjs" http://localhost:5173/ ./proof/after ./flow.mjs
```

每轮用新目录。优先用项目本地预览地址。也支持 HTML 文件路径，但浏览器不允许检查器重新请求本地样式表，横竖屏锁定需另测。最后一项是自己写或审过的本地操作脚本，能以当前用户身份读写文件。优先直接运行项目已有流程，缺失时按真实控件和状态写最短的操作。例如列表筛选后，断言结果内容，关闭详情后检查焦点。状态名用英文、数字或短横线。

```js
import assert from 'node:assert/strict'
export const breakpoints = [672, 1056] // 只在自有主题未提供 --ui-bp-* 时按实际切换点设置
export async function ready(page) {
  await page.getByRole('heading', {name:'设备'}).waitFor()
}
export async function exercise(page, capture) {
  const search = page.getByRole('searchbox')
  await search.fill('A103')
  const result = page.getByRole('row').filter({hasText:'A103'})
  await result.waitFor()
  assert.equal(await page.getByRole('row').count(), 2) // 标题行和唯一命中项
  await capture('filtered')
}
```

ready 在每次导航后执行，等待实际数据，不要固定睡眠。exercise 在主窗口分别执行。断言失败要抛出异常。没有操作脚本时工具仅扫描首屏与布局，此时必须另做交互实测。单次检查涵盖 1440×900、1280×720、768×1024、390×844 CSS px。后两种模拟触控。另以鼠标环境扫描 320 px 与每个登记断点的前一像素、整点、后一像素。附加宽度只测初始布局，若交互会改变布局，再单独覆盖相关状态。

## 自动检查只负责可测的部分

逐个查看 report.json 的 errors 和 review。退出码非零包含加载失败、控制台错误、溢出、操作断言失败或 axe 检出的问题。review 含省略、滚动、控件中心被挡、axe 无法确定的项。逐条回到对应窗口核实。错误含基线已有问题时说明影响和本次范围。禁止通过删断言、裁图、隐藏溢出、缩小文字或全局关闭规则消除报错。

- [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/#contrast-minimum)普通文字对比度至少 4.5:1，大字至少 3:1。大字按 18 pt 或粗体 14 pt 判断。必要的[非文字边界与图形](https://www.w3.org/TR/WCAG22/#non-text-contrast)通常至少 3:1。渐变、图片和透明背景用最差覆盖区域另核实。
- [指针目标](https://www.w3.org/TR/WCAG22/#target-size-minimum)通常至少 24×24 CSS px，留意行内文字、间距等例外。项目触控目标可以更大。检查实际可点击区域。
- [文字放大](https://www.w3.org/TR/WCAG22/#resize-text)到 200% 时不丢功能，[320 CSS px 重排](https://www.w3.org/TR/WCAG22/#reflow)时无无意横滚。复杂二维图表按例外逐个说明。浏览器窗口模拟不能替代真机或完整的无障碍认证。

## 必须打开每张主截图判断观感

1. 对齐与留白。沿网格比较标题、工具栏、字段和数值。重复项应有相同起线和间距，组内比组间紧。检查左右失衡、底部意外空白、首屏被挤掉的主操作。问题优先回到父布局或间距变量。
2. 内容与层级。用真实长标题、无空格编号、空结果和双行内容。检查撞字、裁切、换行和孤立控件。缩小看能否立即分辨页面任务、主要数据与主操作。需要比较的值在相同基线上。修改内容约束、列宽和信息顺序。
3. 色彩与图形。对照计算样式和所选主题，排查相同用途不同色、相邻层级难分、图表仅靠色彩区分、字体替换及图片变形。修正主题角色或组件状态。
4. 交互。用鼠标、触摸与 Tab/Enter/Esc 操作，验证结果、焦点可见和返回、遮挡、滚动及禁用状态。覆盖业务实际有的加载、空值、错误、恢复、深色与减少动画。弹窗等关键状态也需截图。

## 复测通过才结束

按“窗口和状态、预期、实见、原因、改动、同条件复测”记录。实现任务直接修复，纯检查任务只列问题。修复后重跑原失败路径、全部主窗口和相关边界，打开最终截图。没有基线时称视觉验收。有基线时同浏览器、相同数据与尺寸对照差异。检查工具不可用时改用可用浏览器逐项核对，仍缺证据的项目写清缺口。
