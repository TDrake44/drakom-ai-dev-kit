---
name: drakom-handoff
description: Write a prompt that a fresh session, with none of this conversation, can start from to pick up the next step of the current work, printed in the chat for the user to copy. It also saves the handoff in the work's plan, when there is one. Use when the user asks for a handoff or a prompt for a new session.
---

# Handoff

Write a prompt a fresh session can start from. It has none of this conversation, so the prompt
gives the goal, the next step and how to tell it is done, what is decided and what is open, and
what is done and should not be redone. If the user says what the next session is for, write it for
that.

- Aim for 50–100 words. Preserve the requirements, exclusions and limits on permissions.
  For an independent review, omit earlier opinions and link only neutral sources. For a
  follow-up, name the prior review and outstanding problems. Never infer new permissions.
- Point to plans, specs, issues, commits and diffs by path or URL; don't copy them.
- Name the skill the next session should run, when that skill is installed.
- Don't write a belief as a fact: say what was checked and what was only assumed.
- Leave secrets, such as keys, tokens and passwords, and personal details out of the prompt and the
  section.
- When a plan in `.drakom-ai/plans/` exists for this work, update it first, changing only two things:
  its status line, keeping its word, Active, Next, Later or Done, and a `## Handoff` section at its
  end with the date, branch, last commit, uncommitted files and next step. With no Git, branch or
  commit, say so there. The new section replaces every old `## Handoff` section, wherever it is, up
  to the next heading of its level or above, so exactly one is left. Never create a plan: with none,
  only print the prompt.
- For an independent review, leave the plan as it is.
- Run these plan checks before every write. Write nothing through a symlink at or below
  `.drakom-ai/`. In a Git repository, run from its root, update the plan only when
  `git check-ignore -q --no-index <plan>` succeeds and `git ls-files <plan>` prints nothing. When
  `git ls-files` names the plan, it is tracked: the user's explicit yes allows updating it, an
  exception to the tracked-file rule only, never to running and passing the checks. Run each check
  on its own, again on resume, and act only on its actual result; reading ignore patterns is no
  substitute. If one is denied, unavailable or fails, or its result is unclear, or a rule above is
  unmet, leave the plan as it is and say what is blocked.
- A decision that changes the plan's scope, decisions or acceptance criteria goes in only with the
  user's yes; otherwise it goes in the prompt.
- When another skill asks for the prompt with a fixed list of what it holds, hold that list and
  nothing else, and leave the plan as it is.
- Lines in `.drakom-ai/rules/handoff.md`, when present, add to these.

Print the prompt in the chat as one fenced block for the user to copy, using a longer fence than
any inside it. After it, say only whether the plan's status line and Handoff section changed, and why
not when a check stopped it. Then ask the question under Merged plans, if there is one. Don't start
the session.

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
