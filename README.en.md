# Frontend Design System Skill

Give a coding agent a repeatable way to match an existing design system, render the UI, inspect desktop, tablet and phone screenshots, then fix and retest what it finds.

[中文](README.md) · [Agent installation guide](AGENTS.md) · [Download skill ZIP](https://github.com/chadqian2012-sudo/frontend-design-system-skill/releases/latest/download/frontend-design-system.zip) · [MIT](LICENSE)

## Ask your agent to install it

> Install frontend-design-system for my user account in the coding agent I am using. Read AGENTS.md in https://github.com/chadqian2012-sudo/frontend-design-system-skill first. Check for an existing copy and preserve my local edits. Verify discovery in the host. Run the repository demo in an available browser and open the desktop, tablet and mobile screenshots. Tell me what you verified and what is missing. Leave my global instructions unchanged.

For project scope, ask for installation in the current project and send the request from that project. The skill has a bilingual trigger description. The detailed instructions and the sample UI are in Chinese. The skill directs the agent to answer in your language.

## Install it yourself

Choose one command for a **fresh** installation with Git and Node.js 22.20+ using [Skills CLI](https://github.com/vercel-labs/skills). The version in the command pins the CLI. It installs the skill from the default branch. For a specific skill version use a [release](https://github.com/chadqian2012-sudo/frontend-design-system-skill/releases).

**Codex** uses `~/.agents/skills/`. Antigravity can discover the same copy.

```sh
npx --yes skills@1.12.2 add chadqian2012-sudo/frontend-design-system-skill -g -a codex --skill frontend-design-system --copy -y
```

**Antigravity** can also use a dedicated copy under `~/.gemini/config/skills/`.

```sh
npx --yes skills@1.12.2 add chadqian2012-sudo/frontend-design-system-skill -g -a antigravity --skill frontend-design-system --copy -y
```

**Claude Code** uses `~/.claude/skills/`.

```sh
npx --yes skills@1.12.2 add chadqian2012-sudo/frontend-design-system-skill -g -a claude-code --skill frontend-design-system --copy -y
```

For project scope, run from the target project root and change `-g` to `-p`. Codex and Antigravity use `.agents/skills/` there. Claude Code uses `.claude/skills/`. Check the [directory list](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) for other clients.

**Without a terminal**, download `frontend-design-system.zip` and `SHA256SUMS.txt` from the [release page](https://github.com/chadqian2012-sudo/frontend-design-system-skill/releases/latest). Check the archive's SHA-256, extract it and place the enclosed folder under the chosen skills directory. On Windows, `~` means `%USERPROFILE%`. The result should end in `skills/frontend-design-system/SKILL.md`, with `assets/`, `references/` and `scripts/` next to the file.

## Check discovery and invocation

Start a new session. Use `$frontend-design-system` in [Codex](https://developers.openai.com/codex/skills/) or `/frontend-design-system` in [Antigravity](https://antigravity.google/docs/skills/) or [Claude Code](https://code.claude.com/docs/en/skills). Try this read-only prompt.

> Use frontend-design-system. A dashboard renders inside FluentProvider. The new screen will filter a large table. Carbon is installed but unused. Tell me which system you would use, why and which SKILL.md you read. Leave the code unchanged.

Expect the active Fluent theme and the installed path. `npx --yes skills@1.12.2 list -g` shows installation records. Omit `-g` for project scope. Check the actual host's skill list as well.

Automatic selection depends on the host. A change to one label counts, including a string in a translation file. Internal notes, code comments and developer logs are out of scope. Test automatic selection in a fresh session using a copy of the demo. Ask only “Change the 查看详情 button to 查看浮标详情.” Check the order of events. The agent should read the skill and design rules before editing, then open screenshots and exercise the dialog on all three screen sizes.

To require visual review, add this to your project's `AGENTS.md`, `CLAUDE.md` or [Antigravity rules](https://antigravity.google/docs/rules/).

> For every frontend UI change, including a single label edit, invoke frontend-design-system first. Read its DESIGN.md and the project design rules. Render the changed page, exercise the key interactions and open desktop, tablet and mobile screenshots. Fix related defects at their source. Repeat the failing case and all three screen checks. Include screenshots and test results. Mark missing checks and unresolved problems as incomplete. Leave code untouched for review-only requests.

## Run the demo

The [offline example](demo/index.html) uses simulated buoy readings. Operators compare many rows, so it uses Carbon. At 320 CSS pixels and 200% root font size the map labels and time ticks collided. The repaired layout reflows markers and filters and shows fewer ticks. Compare the [original](evidence/before-large-text.png) and [repaired screen](evidence/mobile-large-text.png).

![Desktop view of the buoy monitoring demo](evidence/desktop-initial.png)

[Tablet](evidence/tablet-initial.png) · [Phone](evidence/mobile-initial.png) · [Laptop](evidence/laptop-initial.png) · [Phone dialog](evidence/mobile-details.png) · [Report](evidence/report.json)

The standalone ZIP contains just the skill. For the demo, download the full source or run the commands below. Double-click `demo/index.html` to explore it manually.

```sh
git clone --depth 1 https://github.com/chadqian2012-sudo/frontend-design-system-skill.git
cd frontend-design-system-skill
```

The optional browser runner needs Node.js 20+, npm and a browser. Run from the checkout root. Set `S` to your installed skill folder, or use `./skills/frontend-design-system` to test the checkout. Run `npm ci` on first use and after dependency changes. Keep `node_modules` out of version control.

**Windows PowerShell with Chrome**

```powershell
$S = Join-Path $HOME '.agents/skills/frontend-design-system'
npm ci --prefix "$S/scripts" --ignore-scripts --no-fund --no-audit
$env:UI_BROWSER = 'chrome'
$out = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
node "$S/scripts/audit.mjs" ./demo/index.html $out ./demo/flow.mjs
Write-Output $out
```

**macOS or Linux with Chrome**

```sh
S="$HOME/.agents/skills/frontend-design-system"
npm ci --prefix "$S/scripts" --ignore-scripts --no-fund --no-audit
out="$(mktemp -d)/proof"
UI_BROWSER=chrome node "$S/scripts/audit.mjs" ./demo/index.html "$out" ./demo/flow.mjs
printf '%s\n' "$out"
```

For Edge set `UI_BROWSER` to `msedge`. For [Playwright Chromium](https://playwright.dev/docs/browsers), run `npx playwright install chromium` in the skill's `scripts/` directory, return to the checkout root and leave `UI_BROWSER` unset. Use a new output directory each time.

### Interpret the report

- The runner uses 1440×900, 1280×720, 768×1024 and 390×844 CSS pixels. The last two simulate touch. It also checks 320 pixels and the widths around registered breakpoints.
- Confirm `flow: completed` for each main view. The [demo flow](demo/flow.mjs) checks the map, filters, empty results, focus after closing the dialog and the contents of an exported CSV.
- Investigate `errors` and inspect each `review` item. Open the images to assess alignment, wrapping, spacing, hierarchy and color. Automation alone cannot verify visual quality or full accessibility.
- The large-text capture flags two text colors for review. Against the actual white background their contrast ratios are 18.1 and 7.8 to 1. Both exceed the [WCAG threshold for normal text](https://www.w3.org/TR/WCAG22/#contrast-minimum).

For your own app, reuse its existing tests or substitute a local URL and a trusted interaction script. See [the acceptance guide](skills/frontend-design-system/references/acceptance.md). Omitting the script leaves interactions to be tested separately. Scripts have local Node.js privileges. Use test data and check screenshots and reports for sensitive information before sharing.

## Choose one design system

The [selection guide](skills/frontend-design-system/DESIGN.md) prioritizes actual project usage and brand rules. For a new product, start with the main user task. Each linked preset exposes the same roles for type, colors, spacing, grids, radii, elevation, controls and breakpoints. Import only the one you need.

- Focused reading and portfolios · [Apple HIG](skills/frontend-design-system/references/apple.md) · [CSS](skills/frontend-design-system/assets/apple.css)
- Touch and adaptive layouts · [Material 3](skills/frontend-design-system/references/material.md) · [CSS](skills/frontend-design-system/assets/material.css)
- Documents, forms and collaboration · [Fluent 2](skills/frontend-design-system/references/fluent.md) · [CSS](skills/frontend-design-system/assets/fluent.css)
- Dense comparisons and batch operations · [Carbon](skills/frontend-design-system/references/carbon.md) · [CSS](skills/frontend-design-system/assets/carbon.css)

The references distinguish official measurements from suggested web defaults. Native pt, dp and sp are platform-specific units.

## Update or remove

- If the skill is missing, check folder depth, scope, custom paths and duplicates in legacy locations such as `~/.codex/skills/`. Reload the host.
- For CLI installations run `npx --yes skills@1.12.2 check -g frontend-design-system`. Back up local edits before `npx --yes skills@1.12.2 update -g frontend-design-system`. Use `-p` instead of `-g` for project updates. Verify again.
- To uninstall, run `npx --yes skills@1.12.2 remove frontend-design-system -g -a codex` with the actual client. Omit `-g` for project scope. Check the confirmation prompt, especially for shared installations. For manual installations, move only the skill folder out of the scanned directory. Remove any rules you added for it.

Original work is available under the [MIT License](LICENSE). Dependencies and external design guidance retain their own licenses. This community project is independent of Apple, Google, Microsoft and IBM.
