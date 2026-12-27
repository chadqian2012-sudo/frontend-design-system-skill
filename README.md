# Frontend Design System Skill

让编程智能体沿用项目的设计风格，并在浏览器里检查桌面、平板和手机。发现问题后，智能体修改源码，用相同操作复测，并给出截图。

[English](README.en.md) · [给智能体的安装说明](AGENTS.md) · [下载技能 ZIP](https://github.com/chadqian2012-sudo/frontend-design-system-skill/releases/latest/download/frontend-design-system.zip) · [MIT](LICENSE)

## 把这句话发给智能体

> 请从 https://github.com/chadqian2012-sudo/frontend-design-system-skill 安装 frontend-design-system 到我正在使用的编程工具，供当前用户的所有项目使用。先读仓库根目录的 AGENTS.md。检查同名技能，保留我的改动。安装后确认工具能发现它，使用已有浏览器跑仓库示例，打开三端截图并报告结果。缺少权限或浏览器时明确告诉我。不要改写我的全局指令。

如果只想让一个项目使用，把“当前用户的所有项目”改成“当前项目”，并在目标项目里发出请求。

## 自己安装，选一种方式即可

### 有 Node.js 和 Git

下列命令使用 [Skills CLI](https://github.com/vercel-labs/skills) 1.12.2，需要 Node.js 22.20 或更新版本。命令固定了安装工具的版本，技能取自仓库默认分支。首次安装可直接复制。已有同名技能时，先看[更新和移除](#更新和移除)。

**Codex 或共享目录**。安装到 `~/.agents/skills/frontend-design-system/`，同一台机器的 Antigravity 也会扫描这里。两者一起用时只装这一份。

```sh
npx --yes skills@1.12.2 add chadqian2012-sudo/frontend-design-system-skill -g -a codex --skill frontend-design-system --copy -y
```

**只装到 Antigravity 专用目录**。安装到 `~/.gemini/config/skills/frontend-design-system/`。

```sh
npx --yes skills@1.12.2 add chadqian2012-sudo/frontend-design-system-skill -g -a antigravity --skill frontend-design-system --copy -y
```

**Claude Code**。安装到 `~/.claude/skills/frontend-design-system/`。

```sh
npx --yes skills@1.12.2 add chadqian2012-sudo/frontend-design-system-skill -g -a claude-code --skill frontend-design-system --copy -y
```

只装到当前项目时，在目标项目根目录执行，将 `-g` 换成 `-p`。Codex 和 Antigravity 使用 `.agents/skills/`，Claude Code 使用 `.claude/skills/`。如需其他工具，查阅 [CLI 支持列表](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)。命令负责安装技能文件，内置浏览器工具的依赖在[首次运行](#首次运行浏览器检查)时按需安装。

### 不用命令行

1. 从[版本发布页](https://github.com/chadqian2012-sudo/frontend-design-system-skill/releases/latest)下载 `frontend-design-system.zip` 和 `SHA256SUMS.txt`。对照文本里的 SHA-256 校验值，确认压缩包完整。解压得到同名文件夹，无需复制整个源码仓库。
2. 将它放入上述任一技能目录。Windows 中的 `~` 指用户主目录，在资源管理器地址栏输入 `%USERPROFILE%` 即可打开。
3. 检查最终路径以 `skills/frontend-design-system/SKILL.md` 结尾。确认同级还有 `scripts`、`assets` 和 `references`。多套一层文件夹会影响发现。

## 在新对话里验证

先让智能体回答一个不用写代码的问题。这样可以区分“文件复制成功”和“当前工具真的读到了技能”。

> 使用 frontend-design-system。已有后台使用 FluentProvider，新页面用于批量筛查表格，项目还装有从未使用的 Carbon。应该选什么？请说明你实际读取的 SKILL.md 路径和理由，先不改代码。

预期沿用正在使用的 Fluent 主题。查到的路径应指向刚安装的目录。也可用下面的命令查看登记记录，项目安装则去掉 `-g`。

```sh
npx --yes skills@1.12.2 list -g
```

在 [Codex](https://developers.openai.com/codex/skills/) 中点名 `$frontend-design-system`。在 [Antigravity](https://antigravity.google/docs/skills/) 和 [Claude Code](https://code.claude.com/docs/en/skills) 中输入 `/frontend-design-system`。普通前端需求也可由工具根据描述自动选择，是否命中由该工具决定。

### 每次改 UI 都要验收

只改一个按钮的字也算 UI 修改，包括通过翻译文件改字。只改内部说明、注释和开发日志时跳过。要验证自动调用，在示例副本里开新对话，只发一句“把浮标监测页的‘查看详情’改成‘查看浮标详情’”。核对它是否先读技能和设计规范，再修改页面，最后逐端打开截图并测试详情。点名技能只能验证显式调用。

安装不会写入你的全局规则。若团队希望把验收设为必做项，将下面这段加入项目已有的 `AGENTS.md` 或 `CLAUDE.md`。Antigravity 也可使用[项目规则](https://antigravity.google/docs/rules/)。

> 每次开发或修改前端 UI 前，调用 frontend-design-system，先读技能的 DESIGN.md 和项目设计规范。只改一处界面文案也适用。修改后实际渲染桌面、平板和手机，逐张查看截图并操作关键流程。修复本次发现的相关问题，用原条件复测并重跑三端。交付时附上截图和实测结果。缺少任何一端的证据或问题未解决时，明确说明未完成。只做评审时不修改源码。

## 看一次真实的修复

[示例页面源码](demo/index.html) 使用模拟浮标数据。调度员要比较多行读数，所以选用 Carbon。点击地图可换站点，表格能搜索、筛选和导出。下载[完整源码](https://github.com/chadqian2012-sudo/frontend-design-system-skill/releases/latest)后，保留目录结构即可双击打开 `demo/index.html`。

![浮标监测页面在桌面浏览器中的实际渲染](evidence/desktop-initial.png)

[平板](evidence/tablet-initial.png) · [手机](evidence/mobile-initial.png) · [笔记本](evidence/laptop-initial.png) · [手机详情](evidence/mobile-details.png) · [原始报告](evidence/report.json)

在 320 CSS 像素宽的窗口把根字号调到 200%，地图编号压到文字，时间刻度挤在一起。修复后，标记、筛选栏和表格会按容器宽度重排，图表减少刻度，完整数值仍可读。

[查看修复前](evidence/before-large-text.png) · [查看修复后](evidence/mobile-large-text.png)

## 首次运行浏览器检查

已有项目浏览器测试可以直接复用。要运行附带的检查器，需要 Node.js 20 或更新版本、npm 和一个可启动的浏览器。下例从**完整源码仓库根目录**运行，使用已安装的共享技能。若仅下载了技能 ZIP，请另取示例源码，或直接传入自己项目的本地预览地址。

```sh
git clone --depth 1 https://github.com/chadqian2012-sudo/frontend-design-system-skill.git
cd frontend-design-system-skill
```

Windows PowerShell，已有 Chrome 时使用下列命令。

```powershell
$S = Join-Path $HOME '.agents/skills/frontend-design-system'
npm ci --prefix "$S/scripts" --ignore-scripts --no-fund --no-audit
$env:UI_BROWSER = 'chrome'
$out = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
node "$S/scripts/audit.mjs" ./demo/index.html $out ./demo/flow.mjs
Write-Output $out
```

macOS 或 Linux，已有 Chrome 时使用下列命令。

```sh
S="$HOME/.agents/skills/frontend-design-system"
npm ci --prefix "$S/scripts" --ignore-scripts --no-fund --no-audit
out="$(mktemp -d)/proof"
UI_BROWSER=chrome node "$S/scripts/audit.mjs" ./demo/index.html "$out" ./demo/flow.mjs
printf '%s\n' "$out"
```

- `S` 必须是**实际技能目录**。Antigravity 专用安装改为 `.gemini/config/skills/frontend-design-system`，Claude Code 改为 `.claude/skills/frontend-design-system`。直接从源码试跑，可将 `S` 设为 `./skills/frontend-design-system`。
- 已有 Edge 时把 `chrome` 换成 `msedge`。只有在需要下载浏览器时，进入 `S/scripts` 执行 `npx playwright install chromium`，回到仓库根目录并取消 `UI_BROWSER` 后再运行。Linux 缺系统库时参阅 [Playwright 安装指南](https://playwright.dev/docs/browsers)。
- `npm ci` 仅在首次安装或依赖变化时运行，作用范围限于技能的 `scripts` 目录。项目级安装时不要提交 `node_modules`。每次检查用新的输出目录，保留前一轮证据。

### 如何判断通过

检查器在桌面 1440×900、笔记本 1280×720、平板 768×1024、手机 390×844 下运行。后两者模拟触控。另检查 320 像素及登记断点的前后各一像素。

- `report.json` 中每个窗口应有 `flow: completed`。示例验证地图切换、筛选、无结果恢复、弹窗关闭后焦点返回，以及导出 CSV 中的真实内容。
- `errors` 提示需要排查的失败。`review` 提示要打开截图复核。`visualReview: required` 始终提醒看图。退出码为零不能证明布局美观或完整符合无障碍标准。
- 本仓库示例中，大字页面的一组文字需要复核。读取白底实际颜色后，站名与编号的对比度为 18.1∶1 和 7.8∶1，均高于 [WCAG 普通文字的 4.5∶1](https://www.w3.org/TR/WCAG22/#contrast-minimum)。结果来自 Chrome，移动端为模拟窗口。

### 换成自己的项目

将 `./demo/index.html` 替换为本地开发服务器地址，例如 `http://localhost:5173/`。将 `./demo/flow.mjs` 换成自己编写并检查过的本地操作脚本。参考[最小示例](skills/frontend-design-system/references/acceptance.md)和[完整操作](demo/flow.mjs)。省略最后一项只检查页面和布局，交互需要另测。

操作脚本拥有本机 Node.js 权限。只运行可信代码，使用测试账号和模拟数据。截图和报告可能包含业务资料，分享前检查内容。

## 选型依据和设计变量

先看目标页面实际使用的主题和组件。全新产品再根据用户任务选择一套。四套 CSS 提供相同用途的字体、语义色、间距、网格、圆角、阴影、组件尺寸和断点变量，只引入选中的一份。

- **内容与作品展示** · [Apple HIG 依据](skills/frontend-design-system/references/apple.md) · [CSS](skills/frontend-design-system/assets/apple.css)
- **触屏预约和多栏切换** · [Material 3 依据](skills/frontend-design-system/references/material.md) · [CSS](skills/frontend-design-system/assets/material.css)
- **文档、表单和协作** · [Fluent 2 依据](skills/frontend-design-system/references/fluent.md) · [CSS](skills/frontend-design-system/assets/fluent.css)
- **批量筛选和数据比较** · [Carbon 依据](skills/frontend-design-system/references/carbon.md) · [CSS](skills/frontend-design-system/assets/carbon.css)

参阅 [DESIGN.md](skills/frontend-design-system/DESIGN.md) 了解取舍。每份参考分别列出官方尺度和网页建议。原生 pt、dp、sp 与网页 CSS px 不可直接互换。

## 更新和移除

- **找不到技能**。先打开新对话，核对目录层级和项目范围。检查旧版 `~/.codex/skills`、共享目录、项目目录和工具专用目录是否重复注册。使用自定义目录时以当前工具的技能列表为准。
- **升级**。先运行 `npx --yes skills@1.12.2 check -g frontend-design-system`。备份自己的改动，再运行 `npx --yes skills@1.12.2 update -g frontend-design-system`。项目级检查和更新把 `-g` 换成 `-p`。更新后复测。手动安装请先把旧版移到扫描目录之外，再放入新版。
- **移除**。CLI 安装可运行 `npx --yes skills@1.12.2 remove frontend-design-system -g -a codex`，按实际工具替换 `codex`，项目级移除去掉 `-g`，按提示核对范围。手动安装只需移走对应技能文件夹。共享安装会影响其他读取该目录的工具。若曾手动添加必用规则，也请同步移除相应段落。

## 许可与来源

本仓库原创内容采用 [MIT](LICENSE) 许可。第三方依赖和外部设计规范保留各自的许可。项目独立维护，与 Apple、Google、Microsoft 和 IBM 无隶属关系。
