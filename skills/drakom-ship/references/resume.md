# Resume, or carry on after something moved

For a run where work on the task may already have started, the dev agent cannot resume, or the base or
the PR's head moved. Reading it doesn't by itself make the run a resume, for example when a first ship
starts on an existing branch. Each rule applies only when its own condition holds. The limits and
counts in `SKILL.md` still apply.

## When work already exists

- On resume, first find an Active plan whose `## Status details` names this branch or PR, then an
  Active or Next plan whose title and synopsis clearly match. Mark it Active and reuse it with no new
  plan or interview. With no such plan, write none, interview no one and keep the chat record. Recover
  the phase, both round counts, check counts and decisions from it, the conversation, commits, checks
  and posted round markers, and reconcile any disagreement. If uncertain, stop before another fix or
  push.
- An existing PR starts in the published phase.
- On resume always verify existing work before repeating it.

## Replace the dev agent

If the dev agent cannot resume, verify the checkout and reconcile check counts before replacing it.
Stop if ownership or results are uncertain. Give the replacement the task, permissions, phase, round,
revisions, findings, decisions and counts.

## The base or head moved

- If the base moves, rerun checks. The next review in that phase is a full review against the new base
  and counts a round like any other.
- An unexpected head change requires verifying ownership and coverage again.
- If the target keeps moving, stop and explain the gap.

## Report without a local review record

On resume without a push, a fresh full published review can establish independent coverage despite a
missing local review record. Once coverage is verified, disclose the missing record. Its absence alone
does not block readiness. Never use this to replace the local review before the first push, waive a
requirement or reset either count.
