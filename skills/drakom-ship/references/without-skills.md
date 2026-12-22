# Work without a skill, GitHub, Git or subagents

Use only the parts for what's missing. The shipping rules in `SKILL.md` always apply.

## No remote, GitHub, Git or subagents

- Without a remote or GitHub access, do the safe local work only. Without Git, offer a local patch in
  chat.
- Without subagents, do the dev work yourself and get each review from a fresh session. Never
  self-review.

## If `drakom-dev` isn't installed

The dev agent adds a failing example for a behavior change, implements it, runs checks and inspects
the diff.

## If `drakom-review` isn't installed

- For the blind risk check, use an isolated subagent or session that never saw the author's
  discussion. Give it only the labels, full diff and untracked paths. Without isolation,
  assess risk yourself and report the fallback as non-blind. Use project labels when available,
  else **credentials** or **user data** (High), **agent instructions**,
  **weakens a check** or **other code** (Medium), and Low for the rest.
- A PR target includes the verified repository and PR number, published diff and description.
  Give a PR-only reviewer access only to published material, isolating it from unpublished work.
  Have the reviewer confirm the diff and description snapshot inspected. Require a specific
  claim they checked against the change and their conclusion, even when clear. For an empty
  description or one with no claims, require them to say so. Compare their evidence with
  the exact body supplied and recheck it on GitHub. If they fetch the body independently,
  withhold the expected digest and have them compute a SHA-256 digest of the body they read.
  Verify it against GitHub. Missing evidence or a mismatch means the review is incomplete.
- Verify which files and commits the reviewer inspected.
- `references/posting.md` says how to post without it.

## If `drakom-pr` isn't installed

Push and open the new PR yourself. Use the repo template or summarize the outcome, risk, checks,
review and undo steps.
