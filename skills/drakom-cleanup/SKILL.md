---
name: drakom-cleanup
description: Check where the local plans stand and clean up the kit's leftovers - stale plan statuses, broken links, plans whose pull request merged, and opinion folders over 7 days old, offering finished plans and their opinion folders in one list. Reports first; changes, moves or deletes nothing without a yes. Use for checking stale plans, where plans stand, or cleaning up old opinions.
---

# Cleanup

Paths are relative to the repository root. Run only when asked. Report every
finding and proposed action first, then change, move or delete nothing without a
yes for that item, or for a list that names it; absence of an answer is not
approval. Change, move or delete nothing through a symlink: report a symlinked
file, folder or parent and leave it. List `.drakom-ai/plans/`,
`.drakom-ai/specs/` and `.drakom-ai/assets/opinions/` by folder, since search
tools skip ignored files. Asked to check or revise the repo's rules, say that is
`drakom-setup audit`'s job and offer to run it, when installed, on a yes;
without it, say so and audit no rules. For a mixed request, do the checks here
and make that offer for the rest.

## Plans

Expect each plan to start with a title, then `**Status:** <word>: <one line>`
(word is Active, Next, Later, or Done) and `**Synopsis:**`. A missing header is
a finding: offer to add or fix it, and never delete a plan for it.

Before reading large plans, inventory names, sizes, status headers,
incoming links, and the `**Pull request:** <url>` lines among the paragraphs
after the header. Only those lines count; ignore a pull request cited anywhere
else. Check material status claims against the current worktree and relevant
commits. Classify each plan as current, deferred but useful, completed history,
superseded, or uncertain. Read only the sections this needs.

A plan without the line gets these checks unchanged and no `gh` call. For each
URL, run `gh pr view <url> --json state,mergedAt`. If the last listed pull
request merged, none is open, and the status isn't Done, propose Done, as
`Done: merged in #<number> (<date>)`. Never propose Done for a `**Kind:** Pinned`
plan, one naming work beyond its merged pull requests, or when you can't tell. A
Done plan with a listed pull request still open is a finding. If the last one
closed without merging, the plan is uncertain, so ask. When `gh` is missing, not
logged in or fails, or the URL isn't a GitHub pull request, report that link as
unchecked and finish the other checks; never infer its state from the plan's
text.

Open the report with plans grouped by status word, each with its title. On a
yes to Done, change only the status line. Also offer one list to delete: every
Done or proposed-Done plan whose last listed pull request `gh` showed merged
with none open, or that lists none and is clearly completed or superseded, and
each opinion folder linked only from plans on it, whatever its age. One yes
covers the list; the user may name items to keep, or plans to move to
`.drakom-ai/specs/` instead. A plan kept or not made Done stays, and it and a
moved plan keep their folders. Leave off, naming why, a `**Kind:** Pinned` plan
and one whose status line names a step still to do. Keep deleted plans' unique
decisions locally and repair links; ask which uncertain plans still matter
before deleting any.

## Opinion folders

List each folder not on that list in `.drakom-ai/assets/opinions/` more than 7
days old, by the first `Date: YYYY-MM-DD` line in its `question.md`, else its
newest file, whatever its synthesis says, with each plan, spec or rule
(`.drakom-ai/plans/`, `.drakom-ai/specs/`, `.drakom-ai/rules/`) linking to it.
Offer to delete each unlinked one; keep a linked one unless the user names it,
and say which links its deletion breaks. Fix a plan's link on its own yes; fix
none in a spec or rule. Delete nothing outside `.drakom-ai/assets/opinions/`.

## Report

Verify the remaining relative links and list what was kept, changed and deleted.
Say that Git status doesn't show deleted ignored files, and that only this
checkout was cleaned up; other worktrees keep their copies.
