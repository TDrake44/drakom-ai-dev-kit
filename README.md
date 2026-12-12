# Drakom AI Dev Kit

[![CI](https://img.shields.io/github/actions/workflow/status/TDrake44/drakom-ai-dev-kit/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/TDrake44/drakom-ai-dev-kit/actions)
[![license](https://img.shields.io/github/license/TDrake44/drakom-ai-dev-kit?style=flat-square)](LICENSE)

A set of agent skills for planning, building, reviewing and opening pull
requests, with project rules kept in one place, for Claude Code, OpenAI Codex,
Antigravity and GitHub Copilot.

I built this for my own hobby projects, to spend less time steering agents
through the same workflow and maintaining duplicate agent configuration.

## Quick start

Install the skills with the [`skills` CLI](https://github.com/vercel-labs/skills)
for every project on your machine (user level):

```bash
npx skills add TDrake44/drakom-ai-dev-kit -g
npx skills update -g    # later, to update
```

For one project (project level), run it in that project without `-g`; the
`skills` CLI then keeps its copies and a `skills-lock.json` in the project.

Then ask your AI assistant to run the setup skill in your repository:

```text
/drakom-setup    # Claude Code, Antigravity, GitHub Copilot
$drakom-setup    # OpenAI Codex CLI
```

It creates the `.drakom-ai/` folders, offers the rest of the context below and
proposes project-specific rules from repository evidence, writing each only on
your yes.

The blind risk check in drakom-review and drakom-pr picks a light model from
your tool's own model list (`haiku` in Claude Code). To choose the model, name
one in `.drakom-ai/rules/review.md` or `AGENTS.md`.

Coming from a version that used the `drakom-ai` command? Follow the one-time
cleanup in the [0.7.0 changelog entry](CHANGELOG.md#070).

Upgrading from 0.7.0, where `drakom-setup` and `drakom-cleanup` had other
names? Run `npx skills remove -g drakom-ai-setup drakom-plan-audit`, then
`npx skills add TDrake44/drakom-ai-dev-kit -g`; for a project install, run both
without `-g`.

## Included skills

| Skill | When to use it |
| --- | --- |
| `drakom-setup` | Create the `.drakom-ai/` folders, offer an `AGENTS.md`, a pointer line, `.worktreeinclude` and a pull request template, each written only on a yes, and propose project-specific rules for approval. `audit` checks the existing rules and changes nothing unasked. |
| `drakom-plan` | Turn a request into a plan file before any code: an interview on the open decisions, each with a recommended answer (`quick` skips it), and an offer to split it into smaller plans when the work outgrows one pull request. The interview is adapted from Matt Pocock's [`grilling`](https://github.com/mattpocock/skills) skill (MIT). |
| `drakom-dev` | Build one pull request's worth of work from a plan or a request, test first, then run the repo's checks, re-read the diff and report. |
| `drakom-review` | Review the whole change by default or use `continue` with a named prior review. Use `fix` for up to three review and fix rounds and `post` for one GitHub review of the verified revision. |
| `drakom-pr` | Open a pull request on GitHub: a risk check from the diff alone, a description from the repo's template within its word budget (or a starter it offers once to add), and the link recorded in the plan; never merges, replies or resolves threads. |
| `drakom-handoff` | Write a prompt for a fresh session to pick up the next step, printed in the chat to copy. |
| `drakom-opinions` | Get second opinions or research from several AI tools on a question, a topic, a plan or a change: it writes the question and one prompt per tool, you paste each prompt into its tool, and it synthesizes the answers with its own recommendation. No tool runs another, so it needs no API keys and doesn't rely on a provider allowing one agent to drive another's CLI, which Anthropic's and OpenAI's terms don't clearly allow. Antigravity's [terms](https://antigravity.google/terms) now allow calling its CLI from another agent. |
| `drakom-cleanup` | See where your local plans stand and clean up after merges: stale statuses, broken links, finished plans offered in one list with the opinion folders only they link to, and other opinion folders over 7 days old. It reports first and changes, moves or deletes nothing without your yes, which can cover a whole list. |

## How the skills flow together

![Swimlane flowchart of the Drakom AI Dev Kit skills across fresh contexts, the main session, your approvals and GitHub](docs/skills-flow.svg)

`drakom-plan`, `drakom-dev` and `drakom-review` each finish by offering the next
step — in the same session or in a fresh one through `drakom-handoff` — and
wait for your yes; `drakom-pr` does so when the repo's rules say what follows
an opened pull request. Every skill also runs on its own (for example,
`drakom-dev` straight from a request without a plan, or `drakom-review` on an
existing branch or pull request). `drakom-opinions` fits at any step, research
before a plan included, whenever you want several AI tools' views. When
`drakom-opinions` is installed, `drakom-plan` offers it before building when a
plan splits or you say you are unsure of a decision, unless you asked for `quick`.

### Getting a second review

Run `drakom-review` for a fresh look at the whole change, even if another
tool already reviewed it under your GitHub account. Without a plan or PR
description, include the required behaviors and anything explicitly deferred.
Check the report for who reviewed the code, whether the risk check was blind,
what changed locally and which checks ran.

Use `drakom-review continue` and name the earlier review to check changes
since then and revisit outstanding issues. An empty delta can still have
open findings. If the baseline is unclear, expect a full review.

`drakom-review fix post` never pushes. A fix on your machine leaves the
GitHub thread open. If the published revision changes, the reviewer must
check the new target before posting conclusions or resolving threads.

## Project layout

```text
.drakom-ai/
  .gitignore             # Ignores plans/ and assets/
  rules/                 # Project-owned policies and the optional extension files
  plans/                 # Local, ignored scratchpads
  specs/                 # Shared specifications and decisions
  assets/                # Local, ignored screenshots, logs and opinion rounds
AGENTS.md / CLAUDE.md    # Agent entry points
.worktreeinclude         # Copies the ignored plans and assets into new worktrees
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
`npx skills add ./ -g --skill <name>`.

## License

[MIT](LICENSE)
