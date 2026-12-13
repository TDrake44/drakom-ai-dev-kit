# Agent workflows

[Back to README](../README.md) · [Walk through a change](walkthrough.md)

Paths below refer to your project. The kit's skills are installed with
`npx skills add TDrake44/drakom-ai-dev-kit`, at user level (`-g`) or project
level, where the `skills` CLI keeps its copies and a `skills-lock.json` in your
repository. The context below is optional. The examples in the walkthrough work without setup.
To try unmerged changes, [install from your checkout](../README.md#development).

## The `.drakom-ai/` layout

`/drakom-setup` (`$drakom-setup` in Codex) shows a preview before it writes
anything. It reports what is already there and proposes only what is missing,
each with its path and the reason:

```text
.drakom-ai/
├── .gitignore          # ignores plans/ and assets/
├── assets/             # local, ignored; made when first used
├── plans/              # local, ignored; made when first used
├── rules/
│   └── README.md       # topic rules and the extension files
└── specs/
    └── README.md       # tracked specifications

AGENTS.md               # proposed when missing
CLAUDE.md               # left as it is when it already links to AGENTS.md
.worktreeinclude        # proposed
```

| Path | Tracking | Role |
| --- | --- | --- |
| `.drakom-ai/plans/` | Local (gitignored) | Plans written by `drakom-plan` and worked from by `drakom-dev`, before and while code is written. |
| `.drakom-ai/specs/` | Tracked | Specifications and decisions elevated for review by others or for continuity across sessions. |
| `.drakom-ai/rules/` | Tracked | Project-owned rules, loaded only for the tasks they are routed to. |
| `.drakom-ai/assets/` | Local (gitignored) | Screenshots, mockups or logs an agent reads during a task, and opinion rounds. |
| `AGENTS.md` / `CLAUDE.md` | Tracked | The front door: routes each task to the rules it needs. |
| `.worktreeinclude` | Tracked | Lists ignored files for worktree tools that support it. |

Setup does not create generic `coding.md` or `testing.md` rules. It proposes a
rule only when repository evidence supports it, and writes it only after you
approve.

Declining the PR template leaves your files alone. To skip future offers, you
can put `PR template offer: no` in `.drakom-ai/rules/pr.md`. Setup also honors
an existing `PR template offer: yes` and leaves either answer intact.

## Setting up a project

Setup writes nothing until you answer its preview. Reply with "apply all", the
numbers you want, a change to an item, or "decline all". Declining leaves no
record, so a later run may suggest the same item again.

- **New project.** In an empty folder, setup proposes only
  `.drakom-ai/.gitignore`, the same before or after `git init`, so you can plan
  before you pick a stack, for example with
  `/drakom-plan choose a stack for a recipe app`. Outside Git it asks separately
  before running `git init`. Until Git is set up, plans are plain files that
  backups and copies include. Run `/drakom-setup` again once you have a stack
  and a few scripts, so it can propose commands and rules.
- **Established project.** Setup keeps your `AGENTS.md`, rules and template. It
  proposes changes only with evidence, such as a missing route or a test
  command found in `CONTRIBUTING.md`, each a numbered item you can take or
  leave.
- **Inside another repository.** If the folder you opened sits inside a larger
  Git repository, setup shows both paths and waits for you to say which one is
  the project.

To steer it, say what you want when you run it, such as
`/drakom-setup add a rule that API changes update openapi.yaml` or
`/drakom-setup skip .worktreeinclude`.

## Rules and extension files

`AGENTS.md` should route a task to only the rules that task needs, not hold every
project policy. A rule file in `.drakom-ai/rules/` is loaded when `AGENTS.md`,
`CLAUDE.md` or the "Topic rules" list in `.drakom-ai/rules/README.md` routes to
it.

Six names in `.drakom-ai/rules/` are optional extension files the skills find by
name, with no route. Each adds to a skill's steps and cannot switch one off:

| File | Read by | Holds | Example line |
| --- | --- | --- | --- |
| `verification.md` | `drakom-dev`, `drakom-review`, `drakom-pr`, `drakom-ship` | Commands to run before work counts as done, and manual checks. | Run `pnpm test:e2e` before a UI change counts as done. |
| `review.md` | `drakom-review`, `drakom-dev`, `drakom-pr`, `drakom-ship` | What a review checks, and optionally the model for the blind risk check. | Check that each new API route checks the caller's permissions. |
| `plan.md` | `drakom-plan` | Steps a repo adds to planning. | For a schema change, name the migration and how to roll it back. |
| `dev.md` | `drakom-dev`, `drakom-ship` | Steps a repo adds to building a change. | After editing `openapi.yaml`, regenerate the client with `pnpm gen:client`. |
| `pr.md` | `drakom-pr`, `drakom-ship` | Pull request habits, including draft policy. | Open pull requests as drafts. |
| `handoff.md` | `drakom-handoff` | What a handoff prompt adds. | Name the preview URL being tested. |

Without them, the skills use the commands and conventions in `AGENTS.md` or
`CLAUDE.md`, then their own defaults. To add, revise or retire a rule, run
`/drakom-setup`; `/drakom-setup audit` reports broken routes and duplicate
or conflicting rules without changing anything.

Your own skills stay yours. Don't name them with the `drakom-` prefix, which the
kit's skills use.

## Worktrees and parallel sessions (`.worktreeinclude`)

Git checks out only tracked files, so a fresh worktree starts without the
ignored `.drakom-ai/plans/` and `.drakom-ai/assets/`. The `.worktreeinclude` that
setup offers lists `.drakom-ai/plans/*` and `.drakom-ai/assets/*`:

- **Claude Code** reads it for worktrees it creates (`claude --worktree`) and
  copies the listed ignored files into them. So do Codex-managed worktrees in the
  ChatGPT desktop app, but not worktrees you create yourself with `git worktree`.
- Other worktree helpers, such as `git-worktreeinclude`, use the same file.
- Include only files you intend to share with every worktree. Keep secrets out.
