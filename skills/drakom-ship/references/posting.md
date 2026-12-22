# Post a published review or a reply

For the coordinator, before the first post or reply of a run. "Published review rounds" in `SKILL.md`
says what may be posted and when. The footer is the one under "Footer" in `SKILL.md`.

- If installed, use the posting step of `drakom-review post` with its GitHub template and the
  existing result, with inline comments for findings on the diff where possible. Follow the
  `## Posting safely` section of its `references/github-review.md` for the format, snapshot,
  pending-review and retry checks. Do not start another review. Add `Round <n>` to the visible
  footer. If missing, write a summary with the recommendation, confirmed findings, checks, risk,
  reviewer, round and both commits. Remove secrets and private context. Before each write (creation,
  submission and retries), reread base and head and pin `commit_id` to the reviewed head. On a
  mismatch or unverifiable content, stop writing, leave any pending review untouched and report
  what already happened. If the account already has a pending review on the PR, leave it
  untouched, stop and ask the user; never overwrite another draft. The only exception is the
  review this run just created. Submit it only when its ID is the one GitHub returned on creation
  and its account, PR and `commit_id` match. If any of that can't be verified, including after a
  resume or an uncertain creation, leave it untouched, stop and ask. After an uncertain response
  or a 5xx, check for a successful write before trying again; never post twice.
- If the user asked the named PR reviewer to post its own review, it writes only that review, and you
  verify it as below.
- Shipping adds to those checks: before each write, verify the open PR, repository, base, head
  and description still match the review. On a change, withhold the post and recheck the target
  and review. Submit a single `COMMENT` review. Mark the summary with
  `<!-- drakom-ship round=<n> body-sha256=<digest> -->` before the footer. Hash the exact UTF-8
  description (empty if absent). Whether or not the review skill is installed, end the footer with
  `<!-- drakom-review head=<head> base=<base> -->` using both full commit SHAs.
  Never approve or request changes through GitHub.
- Before posting, including on resume or after an uncertain result, check all pages of
  reviews from all authors. Consider only a submitted `COMMENT` review with a round marker,
  a valid digest and the closing footer's hidden marker matching its submitted commit.
  Ignore quoted or fenced examples. A matching post for this round, author, PR, commits and
  description digest is a retried write: reuse it. A later round on unchanged commits has a new
  round number and gets its own post. If a candidate has a different or unverified author,
  withhold the post and report the possible duplicate. Never trust a marker alone. If a post for
  this round is stale, report the mismatch and do not repost without new permission.
- Reply once in each rejected finding's thread with the evidence and the footer,
  ending with `<!-- drakom-ship reply round=<n> -->`. Before replying, read all pages of the thread's
  comments and reuse a matching marked reply only from the signed-in account. Never resolve threads.
- If uncertain or blocked, stop writing and report the gap. Verify each submitted review
  and reply, and include its link or the reason for skipping it in the report.
