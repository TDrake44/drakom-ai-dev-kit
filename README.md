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

Open your project and run the setup skill in your agent.

```text
/drakom-setup    # Claude Code, Antigravity, GitHub Copilot
$drakom-setup    # Codex
```

Setup reads your project first, then shows a preview: what it found, each
file it would add or change and why, and what it left out. Nothing is
written until you apply all of it, pick items or customize them. You can
also decline everything. In an empty folder it can start with just a place
for plans; run it again once you choose a stack.

## Working on a change

You can use any skill on its own, even if you skipped setup. For example,
run `/drakom-review` on a branch with changes to get a review in chat.

To delegate a change through a pull request, ask for `drakom-ship` explicitly.
It can commit and push a branch, open a GitHub PR and fix problems.
It reviews the local change and the published PR, even without CI or a reviewer bot.
Once the PR opens, it posts every PR review as a GitHub comment before fixing, and replies
with evidence to findings it rejects. Say “keep reviews in chat” to opt out.
It allows up to three local reviews and then up to three PR reviews.
If important issues remain at either limit, it stops so you can rethink the approach.
You decide when to merge.

`drakom-plan`, `drakom-dev`, `drakom-ship` and `drakom-handoff` notice Active plans whose linked
PR has merged. They ask once, at the end, before marking a finished plan Done or correcting the
status of one with work left. If you keep a `.drakom-ai/plans/queue.md`, a yes also corrects that
plan's status there. This needs `gh`, signed in; without it, nothing changes.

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
| `drakom-ship` | Delegate one change, review it locally and on the PR, follow checks and post each PR review. Writes a plan if none matches. |
| `drakom-pr` | Open a prepared branch as a GitHub PR. |
| `drakom-handoff` | Get a short prompt to resume in a fresh session. The handoff is also saved in the work's plan, when there is one. |
| `drakom-opinions` | Compare answers from several tools at any step. It asks approved tools directly and gives you prompts to relay for the rest. |
| `drakom-cleanup` | Inspect local plans and opinion folders over 7 days old. Approve cleanup before anything changes. |

The planning interview adapts Matt Pocock's [grilling](https://github.com/mattpocock/skills)
skill (MIT). For installation and prompts, use the conventions of your agent.
Available tools, permission prompts and independent review support vary by client.

## Review preferences

Reviews and second opinions can ask another tool directly once you approve it.
Add a line like this to your agent's personal instructions:

```text
For reviews and second opinions, you may ask Codex and GitHub Copilot directly,
read-only, with the current project's code and my quota. Use Codex at high effort.
```

Edit or delete that line to change or revoke it. A request overrides it once,
for example `/drakom-opinions manual` to relay the prompts yourself. The skills
never write that line for you. Installing a tool or using it in an earlier topic
is not approval, and project rules can only restrict which tools are used.

Without an approved tool, a review uses an isolated reviewer or a fresh session,
never the session that wrote the change, and opinions gives you prompts to relay.

You can name a reviewer for either part of shipping. For example,
`/drakom-ship Fix the startup flag. PR reviews: codex, high effort`
keeps local reviews with the agent's own isolated reviewers. Codex reviews the
published PR after it opens and after each repair push, and the shipping agent posts each
review. To make that your standing choice, add a line to your personal instructions:

```text
For drakom-ship's published PR reviews, use Codex at high effort.
```

The request overrides that line. Naming a tool in either place lets it read the published PR
and use your quota, but never local work. Approving a tool for reviews in general doesn't change
who reviews when shipping: without a named reviewer, both phases use the shipping agent's own
provider.
When the repo keeps `.drakom-ai/plans/` ignored by Git and no plan matches, `drakom-ship`
writes a quick plan, or interviews you first if you ask, so the work shows as Active and can
resume.
The shipping agent hands the build and each repair round to a dev agent on its own
model. The dev agent commits locally but never pushes or touches GitHub; the shipping
agent verifies its work, pushes, posts and replies.

PR descriptions, reviews and replies the skills post end with a small footer naming the skill, agent
tool, model and effort, or `model unknown` if the tool doesn't show it. To leave any of that out,
forbid it in your personal instructions or project rules.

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

To try unmerged changes, run `npx skills add ./ -g` from your checkout.
To try just the review skill, run `npx skills add ./ -g --skill drakom-review`.

## License

[MIT](LICENSE)
