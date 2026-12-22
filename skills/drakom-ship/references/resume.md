# Resume, or carry on after something moved

For a run that picks up earlier work, replaces its dev agent, or finds that the base or the PR's head
moved. The limits and counts in `SKILL.md` still apply, and nothing here resets a count.

## Pick up earlier work

- First find an Active plan whose `## Status details` names this branch or PR, then an Active or Next
  plan whose title and synopsis clearly match. Mark it Active and reuse it with no new plan or
  interview. With no such plan, write none, interview no one and keep the chat record.
- Recover the phase, both round counts, check counts and decisions from it, the conversation, commits,
  checks and posted round markers, and reconcile any disagreement. If uncertain, stop before another
  fix or push.
- An existing PR starts in the published phase.
- Always verify existing work before repeating it.

## Replace the dev agent

If the dev agent cannot resume, verify the checkout and reconcile check counts before replacing it.
Stop if ownership or results are uncertain. Give the replacement the task, permissions, phase, round,
revisions, findings, decisions and counts.

## The base or head moved

- If the target changed, invalidate stale evidence and recheck.
- If the base moves, rerun checks. The next review in that phase is a full review against the new base
  and counts a round like any other.
- An unexpected head change requires verifying ownership and coverage again.
- If the target keeps moving, stop and explain the gap.

## Report without a local review record

On resume without a push, a fresh full published review can establish independent coverage despite a
missing local review record. Once coverage is verified, disclose the missing record. Its absence alone
does not block readiness. Never use this to replace the local review before the first push, waive a
requirement or reset either count.
