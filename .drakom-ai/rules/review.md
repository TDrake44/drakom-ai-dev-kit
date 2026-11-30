# Review Rules

The review rules themselves are in `AGENTS.md` § Code Review Rules. This file adds what
`drakom-review` needs that is specific to this machine's tools.

## Other tools

Never call another tool's CLI to run a review or a risk check: Antigravity's consumer terms forbid
other agents running `agy` (<https://antigravity.google/docs/faq/>), and the other providers' terms
don't clearly allow it.
