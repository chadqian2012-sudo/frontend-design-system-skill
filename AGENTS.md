# Install frontend-design-system in a coding agent

Follow these steps when the user asks to install or verify this skill. Reading this repository alone does not authorize changes to a user profile or a project.

## Identify the target

- Repository `chadqian2012-sudo/frontend-design-system-skill`. The only installable folder is [skills/frontend-design-system](skills/frontend-design-system/SKILL.md). Preserve the folder name and its complete contents, including `LICENSE`. Keep `demo/` and `evidence/` outside the skills directory.
- Use the requested harness and scope. Use the active harness when the user says “here”. For a project install, work from the target project root. For user scope, use the harness's configured home. Confirm the target if it is ambiguous.
- Check the harness's skill list and the project, shared and harness-specific paths for an existing `frontend-design-system`. Include legacy `~/.codex/skills` and custom imports in `~/.gemini/config/skills.json` where applicable. Reuse a matching installation. Preserve local edits and resolve conflicts with the user before overwriting. Leave unrelated skills and user instructions alone.

## Install one copy

With Git and Node.js 22.20+ available, use the following command for a user-wide Codex install from the default branch.

```sh
npx --yes skills@1.12.2 add chadqian2012-sudo/frontend-design-system-skill -g -a codex --skill frontend-design-system --copy -y
```

- `codex` uses `~/.agents/skills/`. Antigravity can read this shared location too.
- For a dedicated Antigravity installation, replace `codex` with `antigravity`. Its user directory is `~/.gemini/config/skills/`.
- For Claude Code, replace `codex` with `claude-code`. Its user directory is `~/.claude/skills/`.
- For a project replace `-g` with `-p`. Check `.agents/skills/` for Codex or Antigravity and `.claude/skills/` for Claude Code. Report any lockfile added by the CLI.
- For a different client, verify its supported [skill location](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) first.

For a pinned v1.0.1 or a system without npx, use [the ZIP](https://github.com/chadqian2012-sudo/frontend-design-system-skill/releases/download/v1.0.1/frontend-design-system.zip). Verify its SHA-256 against [SHA256SUMS.txt](https://github.com/chadqian2012-sudo/frontend-design-system-skill/releases/download/v1.0.1/SHA256SUMS.txt) before extracting. Place the included `frontend-design-system` folder directly under the selected skills directory. Alternatively, Codex's `$skill-installer` can install `skills/frontend-design-system` from this repository at ref `v1.0.1`. Check its returned path.

## Confirm the outcome

1. Resolve `S` to the installed folder. Check `S/SKILL.md` for `name: frontend-design-system` and verify `DESIGN.md`, `assets/`, `references/acceptance.md` and `scripts/audit.mjs`. If installed with the CLI, check `npx --yes skills@1.12.2 list -g --json` for user scope or omit `-g` for project scope.
2. Reload the harness or start a new session when possible. Confirm that the harness discovers one enabled skill at the intended path. If you can only inspect files or CLI output, say so. Do not infer automatic invocation from a successful copy.
3. For a requested demo, use a separate checkout of the same revision. Review [the flow](demo/flow.mjs) and follow [the browser instructions](README.en.md#run-the-demo) using the installed `S`. Use an existing browser when possible. Keep proof in a fresh directory. Open the desktop, tablet and phone images, inspect the other captured states and resolve every review item. Report the browser, operations, screenshot paths and any missing checks.
4. For UI work, including a single UI label or translation edit, follow the installed [SKILL.md](skills/frontend-design-system/SKILL.md) and [DESIGN.md](skills/frontend-design-system/DESIGN.md). Change a project's standing instructions only when requested. A read-only review leaves the source intact.

Report the installation scope, resolved path, version, discovery result and any limits. For upgrades and removal see the [maintenance notes](README.en.md#update-or-remove).
