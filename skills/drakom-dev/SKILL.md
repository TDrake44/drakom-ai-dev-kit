---
name: drakom-dev
description: Build one pull request's worth of work from a plan or a request, test first, then run the repo's checks, re-read the diff and report. Use to implement a planned step, a feature, a bug fix or a refactor.
---

# Dev

## Repo facts and defaults

- **Verification commands,** including how to run one test: `AGENTS.md` or `CLAUDE.md`, plus
  `.drakom-ai/rules/verification.md` when present; else the package scripts, Makefile or CI. With
  none, say so.
- **Review rules:** `.drakom-ai/rules/review.md`, the `## Code Review Rules` section, and the topic
  rules that `.drakom-ai/rules/README.md` or those files route to for the changed paths. With none:
  a claim nothing backs, an input the author did not try, a stated risk that claims too little.
- **What a change needs,** such as a changelog entry or docs, and the branch and commit
  conventions: the same files; else match the recent `git log`.

Lines in `.drakom-ai/rules/dev.md` add to these steps and cannot remove the failing test first, the
scope, or reporting each check as it ran.

## Plan checks

Write to a plan only when no part of its path below the root is a symlink. In a Git repository,
run from its root: `git check-ignore -q --no-index <plan>` must succeed, and `git ls-files <plan>`
must print nothing unless the user explicitly allows editing that tracked plan. This holds even for
a status line or a pull request link. Run each check on its own, again on resume, and act only on
its actual result; reading ignore patterns is no substitute, and that permission never excuses a
check. If one is denied, unavailable or fails, or its result is unclear, leave the plan and every
ignore file unchanged and say what is blocked.

## Steps

1. Start from the plan in `.drakom-ai/plans/` for this work, when there is one, and build only its
   next pull request. Identify requirements and exclusions from the plan or request.
   Pass both to any reviewer, including when there is no plan.
2. When the work outgrows one pull request's purpose, stop and propose a split.
3. The user's request to build from a plan approves it. Before changing code, set its status line
   to `**Status:** Active: <the piece in progress>` unless it already says Active, and change
   nothing else in it. Ask before reopening a Done plan.
4. For a behavior change, write one test, run it alone and see it fail for the right reason, then
   write the least code that passes it. Repeat.
5. Change only what the scope needs. Leave unrelated changes, and other people's, alone.
6. Run the verification commands. Never report a failing or skipped run as passing.
7. Re-read the whole diff against the criteria and the review rules, fix what you find, and add
   what the repo requires of a change.
8. Report the changed files, each check and its result, what is left, and the part most worth a
   person's look.

Don't commit or push unless the user or the repo's rules say to. When the checks pass, update the
plan's status line, if there is a plan. Keep the status word Active while work or review remains,
and write no status word but Active, Next, Later or Done. Never create a plan. Unless the user
already authorized further work, stop after the build, apart from the question under Merged plans.
Respect the limits of that authorization.

## Merged plans

Do this last, with this skill's final report, so it never holds up the work. When another skill
runs this one, skip it and leave it to that skill.

- Look only at Active plans in `.drakom-ai/plans/` that have `**Pull request:** <url>` lines among
  the paragraphs after the header and aren't `**Kind:** Pinned`. Only those lines count; ignore a
  pull request cited anywhere else. With no such plan, make no `gh` call and skip the rest.
- For each URL, run `gh pr view <url> --json state,mergedAt`. Go on with a plan only when its last
  listed pull request merged and none is open. If `gh` is missing, not logged in or fails, or the
  URL is not a GitHub pull request, say the link is unchecked and change nothing in that plan; never
  infer its state.
- If the plan still names work to do beyond the merged pull requests, such as another piece, a check
  or a release, or you can't tell, don't offer Done. Offer a corrected status line that stays Active,
  or nothing when the line is already right. Otherwise offer `Done: merged in #<number> (<date>)`,
  from the last pull request.
- Before asking, and again before each write, run the plan checks above on each file to change,
  `queue.md` included: no part of its path below the root is a symlink and, in a Git repository, from
  its root, `git check-ignore -q --no-index <file>` must succeed and `git ls-files <file>` must print
  nothing. If a check fails or can't run, leave that file unchanged and say why. For a tracked file
  that passes the others, say in the question that it is tracked, and write it only on that yes.
- Ask one question for all the plans found, showing each new status line. Change only the status line
  of each plan with a yes; no answer is a no. A yes here approves nothing else.
- On a yes, if `.drakom-ai/plans/queue.md` exists and links the plan, correct only the status text on
  that line. Never add, remove or reorder lines, or create the file. Without the file or a link, say
  nothing about it.
