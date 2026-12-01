# Review Rules

The review rules themselves are in `AGENTS.md` § Code Review Rules. This file adds what
`drakom-review` needs that is specific to this machine's tools.

## Other tools

Never call another tool's CLI to run a review or a risk check: Anthropic's and OpenAI's terms don't
clearly allow one agent to drive another's CLI. Antigravity's terms now allow calling `agy` from
another agent (<https://antigravity.google/terms>), but the rule applies to every tool alike.
