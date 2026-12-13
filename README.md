# Drakom AI Dev Kit

[![CI](https://img.shields.io/github/actions/workflow/status/TDrake44/drakom-ai-dev-kit/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/TDrake44/drakom-ai-dev-kit/actions)
[![license](https://img.shields.io/github/license/TDrake44/drakom-ai-dev-kit?style=flat-square)](LICENSE)

I built this for my own hobby projects. I wanted to spend less time steering
agents through the same workflow and maintaining the same project rules in
several tools.

Drakom keeps those rules in one place. Its Markdown skills help you plan,
build, review and open pull requests with Claude Code, Codex, Antigravity
or GitHub Copilot.

## Quick start

Install from GitHub with the [skills installer](https://github.com/vercel-labs/skills).
Omit `-g` for a project installation.

```bash
npx skills add TDrake44/drakom-ai-dev-kit -g
```

**Trying this branch before it merges?** From this checkout use `npx skills add ./ -g`
instead. The GitHub command installs the default branch.

Open your project and run the setup skill in your agent.

```text
/drakom-setup    # Claude Code, Antigravity, GitHub Copilot
$drakom-setup    # Codex
```

Setup creates the `.drakom-ai/` folders and reads your project to suggest
rules, like which commands to run before committing. You choose which rules
to save.

## Working on a change

You can use any skill on its own, even if you skipped setup. For example,
run `/drakom-review` on a branch with changes to get a review in chat.

To delegate a change through a pull request, ask for `drakom-ship` explicitly.
It can commit and push a branch, open a GitHub PR and fix problems.
It allows up to three local reviews
and then up to three GitHub repairs. If important issues remain at either
limit, it stops so you can rethink the approach. You decide when to merge.

[Follow one example from request to PR](docs/walkthrough.md) ·
[Project rules and worktrees](docs/agent-workflows.md)

![Choose a standalone skill or delegate a change with drakom-ship](docs/skills-flow.svg)

## Included skills

| Skill | When to use it |
| --- | --- |
| `drakom-setup` | Create project context or use `audit` to inspect the rules. |
| `drakom-plan` | Decide what to build. Get a local plan and stop before code. Use `quick` to skip the interview. |
| `drakom-dev` | Build from a request or plan, test first and check the change locally. |
| `drakom-review` | Review the whole change. Use `continue` for a follow-up, `fix` for up to three rounds and `post` to publish one GitHub review. |
| `drakom-ship` | Delegate one change through a reviewed PR and follow its checks. |
| `drakom-pr` | Open a prepared branch as a GitHub PR. |
| `drakom-handoff` | Get a short prompt to resume in a fresh session. |
| `drakom-opinions` | Compare answers from several tools at any step. You relay the prompts. |
| `drakom-cleanup` | Inspect local plans and opinion folders over 7 days old. Approve cleanup before anything changes. |

The planning interview adapts Matt Pocock's [grilling](https://github.com/mattpocock/skills)
skill (MIT). For installation and prompts, use the conventions of your agent.
Available tools, permission prompts and independent review support vary by client.

## Review preferences

For an independent review, the agent can use an isolated reviewer or a fresh
session. Another provider is optional and requires permission to share the
relevant code and use its quota. Installing a tool grants no such permission.

The separate risk check looks at what could go wrong from the diff alone.
To choose its model, name one in `.drakom-ai/rules/review.md` or `AGENTS.md`.
Most projects can use the default.

## Updating

Use `npx skills update -g` to update global installations.

Coming from a version that used the `drakom-ai` command? Follow the one-time
cleanup in the [0.7.0 changelog entry](CHANGELOG.md#070).

Upgrading from 0.7.0, where `drakom-setup` and `drakom-cleanup` had other
names? Run `npx skills remove -g drakom-ai-setup drakom-plan-audit`, then
`npx skills add TDrake44/drakom-ai-dev-kit -g`; for a project install, run both
without `-g`.

## Project layout

```text
.drakom-ai/
  .gitignore             # Ignores plans/ and assets/
  rules/                 # Project-owned policies and the optional extension files
  plans/                 # Local, ignored scratchpads
  specs/                 # Shared specifications and decisions
  assets/                # Local, ignored screenshots, logs and opinion rounds
AGENTS.md / CLAUDE.md    # Agent entry points
.worktreeinclude         # Lists ignored files for supported worktree tools
```

Any rule file can go in `.drakom-ai/rules/`; the skills load it when `AGENTS.md`,
`CLAUDE.md` or `.drakom-ai/rules/README.md` routes to it. Six names there are
optional extension files the skills find on their own: `verification.md`,
`review.md`, `plan.md`, `dev.md`, `pr.md` and `handoff.md`. The `rules/README.md`
that setup writes says what each holds.

The [workflow guide](docs/agent-workflows.md) covers the layout, rules and
worktrees in more detail. See the [changelog](CHANGELOG.md) and
[GitHub Releases](https://github.com/TDrake44/drakom-ai-dev-kit/releases) for
release history and the [security policy](SECURITY.md) for vulnerability
reporting.

## Development

From a checkout of this repository, with Node.js 24 (see `.nvmrc`) and pnpm:

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm test
```

To try a skill change before it merges, install it from the checkout with
`npx skills add ./ -g --skill drakom-review` (for review).

## License

[MIT](LICENSE)
