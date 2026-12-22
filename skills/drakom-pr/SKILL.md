---
name: drakom-pr
description: Open a pull request on GitHub for the current branch, and nothing else - a risk check from the diff alone, a description from the repo's pull request template within its word budget, the acceptance criteria and size checked first, and the link recorded in the plan. It never merges, replies or resolves threads. Use when a reviewed branch is ready to open.
---

# Pull request

Opening the pull request is the whole job. It needs GitHub and `gh`, signed in.

## Repo facts and defaults

- **Template:** `pull_request_template.md` (any case, or `.txt`) in `.github/`, the root or `docs/`,
  as GitHub reads it; with none, `references/pull_request_template.md` here.
- **Risk labels:** the opening comment of `pull_request_template.md` (any case, or `.txt`) in
  `.github/`, the root or `docs/`, else **credentials** or **user data** (High),
  **agent instructions**, **weakens a check** or **other code** (Medium), and Low for the rest.
- **Branch, title and commit conventions,** and any review a pull request needs first:
  `.drakom-ai/rules/pr.md`, `.drakom-ai/rules/review.md`, `AGENTS.md` or `CLAUDE.md`; else match the
  recent `git log`.
- **Risk-check model:** `.drakom-ai/rules/pr.md`, then `.drakom-ai/rules/review.md`, then anywhere
  in `AGENTS.md` or `CLAUDE.md`.
- **Manual checks:** `.drakom-ai/rules/verification.md`, when present.

Lines in `.drakom-ai/rules/pr.md` add to these steps and cannot remove the risk check from the diff
alone, the word count, the questions before pushing or the hands-off rule.

## Steps

1. **Target.** Check `gh auth status` and a GitHub remote; without them, say so and stop. The base
   is the default branch unless the user names one. If a pull request is open for this branch, give
   its link in your reply and stop. On the default branch or with uncommitted changes, say what is
   needed, a branch or a commit named by the conventions, and do it on a yes.
2. **Template.** Use the existing template or the starter in memory. Never install or change
   a template or record a preference while opening a PR.
3. **Risk, from the diff alone.** Reuse a blind risk result and its model and effort only for
   the same base and head with a clean tree at both checks. Otherwise, before drafting,
   classify the diff on the model `references/risk-model.md` picks, at the effort it gives.
   Give it the labels, the diff command and the untracked paths; it reads nothing else and
   uses only those labels. Assess the whole diff. One `path:line` per label; when unsure, the
   higher level. Without subagents, classify it yourself first and say it was not blind.
4. **Before pushing,** ask when the repo needs a review and independent coverage is missing
   for this base and head. Require a full review of a clean tree or a full review followed
   by fresh reviewers checking every change and outstanding finding on the same base.
   A risk result or self-review cannot establish coverage. Honor stricter policies.
   Also ask when an acceptance criterion of the plan or request is not met and nothing records
   why, or the diff passes about 1,000 changed lines with no reason given for not splitting it.
5. **Description.** Follow the template, with the risk result, at the top, after any opening
   comment, when the template has no place for it; a `Not done: …, because …` line in Reviewer
   focus for each criterion left out; and the manual checks. Count its words outside comments
   against the budget its opening comment sets, else about 200, and cut to fit; a large change may
   run over, with Reviewer focus kept short. End with the [footer](#footer). The title follows the
   commit conventions.
6. **Open.** Recheck the target and clean tree before you push. If either changed, repeat
   the affected checks. Confirm the intended remote and commits, then push the branch and run `gh pr create`, ready for review unless
   `.drakom-ai/rules/pr.md` asks for a draft.
7. **Plan.** If a plan in `.drakom-ai/plans/` is for this work and passes the plan checks below,
   add `**Pull request:** <url>` as its own paragraph after the header and any such line already
   there, and update the status line. Keep the status word Active while work or review remains,
   and write no status word but Active, Next, Later or Done. Never create a plan or an ignore file.

## Footer

End every description with this line as its own last paragraph, even when the template doesn't
mention it:

```markdown
<sub>Opened with `/drakom-pr` · AGENT_TOOL · MODEL (EFFORT)</sub>
```

Give the agent tool and model writing the description. When another installed skill, such as
`/drakom-ship`, opens the pull request through this one and has its own footer for a description,
use that line instead. Take the model's family and tier, not its exact ID, and its effort from the
tool's settings or session info, never from the model's own description of itself. Write
`model unknown` if they don't show the model, and leave out an effort they don't show. If the user's,
project's or tool's rules forbid AI attribution or naming the model, leave out what they forbid, even
the whole line. The footer doesn't count toward the word budget. Commit messages get no footer.

## Hands off

Never merge, reply on the pull request, resolve its threads, comment on it or edit it once open.
Give the link in your reply, not only in tool output. Return control to the caller.
Follow any separately authorized follow-up under its own permissions.

## Plan checks

Write to a plan only when no part of its path below the root is a symlink. In a Git repository,
run from its root: `git check-ignore -q --no-index <plan>` must succeed, and `git ls-files <plan>`
must print nothing unless the user explicitly allows editing that tracked plan. This holds even for
a status line or a pull request link. Run each check on its own, again on resume, and act only on
its actual result; reading ignore patterns is no substitute, and that permission never excuses a
check. If one is denied, unavailable or fails, or its result is unclear, leave the plan and every
ignore file unchanged and say what is blocked.
