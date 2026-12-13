# Review Rules

The review rules themselves are in `AGENTS.md` § Code Review Rules. This file adds what
`drakom-review` needs that is specific to this machine's tools.

## Cross-tool reviews

You may delegate a review to another tool when its terms allow it and the user has authorized
sharing the project with that provider and using its quota. For example, [Antigravity's
terms](https://antigravity.google/terms/) allow agents to call the unmodified `agy` CLI.

Start a fresh session with the review brief. The reviewer reads the change and reports findings
without editing files or posting to GitHub. Keep the separate blind risk check in the current tool.
