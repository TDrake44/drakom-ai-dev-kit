# Merged plans

For the plans found, using only their `**Pull request:** <url>` lines after the header:

- For each URL, run `gh pr view <url> --json state,mergedAt`. Go on with a plan only when its last
  listed pull request merged and none is open. If `gh` is missing, not logged in or fails, or the
  URL is not a GitHub pull request, say the link is unchecked and change nothing in that plan; never
  infer its state.
- If the plan still names work to do beyond the merged pull requests, such as another piece, a check
  or a release, or you can't tell, don't offer Done. Offer a corrected status line that stays Active,
  or nothing when the line is already right. Otherwise offer `Done: merged in #<number> (<date>)`,
  from the last pull request.
- Before asking, and again before each write, run this skill's plan checks on each file to change,
  `queue.md` included. Where they say plan, they mean that file. Create or edit nothing to make a
  check pass. If a check fails or can't run, leave that file unchanged and say why. The one exception
  is a tracked file, one that `git ls-files` lists: when the other checks pass, say in the question
  that it is tracked, and write it only on that yes.
- Ask one question for all the plans found, showing each new status line. Change only the status line
  of each plan with a yes; no answer is a no. A yes here approves nothing else.
- On a yes, if `.drakom-ai/plans/queue.md` exists and links the plan, correct only the status text on
  that line. Never add, remove or reorder lines, or create the file. Without the file or a link, say
  nothing about it.
