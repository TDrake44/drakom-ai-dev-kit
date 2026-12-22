# Write a new plan or fill in a stub

For when no plan matches the request, or the chosen plan doesn't say how to tell the work is done. On
resume, write no new plan and interview no one. This needs Git and an existing `.drakom-ai/plans/`;
without either, use no plan. The plan checks are under "Start or resume" in `SKILL.md`.

## Write a new plan

- Write a new plan only when none matches. Pick a free kebab-case name from the outcome and
  run the plan checks on that path. By default write a quick plan with the assumptions stated
  and ask nothing about it. If the request asks for an interview, follow only `drakom-plan`'s
  interview if installed, not its file, Next status or approval stop; else ask the open
  decisions together, each with a recommended answer. The ship request approves the plan,
  with no approval stop. Then run the checks again, write the plan yourself
  without overwriting anything, and build. Start it with `# <Title>`, then
  `**Status:** Active: <the piece in progress>` and `**Synopsis:** <one or two sentences>`, each
  its own paragraph. Then give the assumptions or decisions, requirements, exclusions,
  acceptance criteria, how it will be tested and `## Status details` with the branch, base and
  phase "building".
- For a new plan, nothing may exist at the path, and no permission makes a tracked path
  usable.
- Write no new plan and ask nothing about one when a plan check fails for its path: not ignored, a
  symlink, tracked, a file already there, or a check that can't run or is unclear. Create no
  folder or ignore file, and ship with the chat summary as the resume record.

## Fill in a stub

A plan is a stub when nothing in it says how to tell the work is done; judge the content, not the
headings. Before any write, ask the open questions together, each with a recommended answer. Then add
the decisions, exclusions, acceptance criteria and tests below the existing text, rewriting none of
it, and build with no approval stop. If the plan checks block the write or the plan is tracked, keep
the answers in chat and in the build assignment. A resume never interviews.
