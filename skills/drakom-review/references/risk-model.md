# Risk-check model

To choose a model, name it in `.drakom-ai/rules/review.md` or `AGENTS.md`; this file is replaced
when the kit updates.

Run the blind risk check on the first that applies, passed to the subagent tool by name:

1. The model the repo's rules name for the tool running it, read where the skill's repo facts say.
   If the tool doesn't list it, go on and report it as not found.
2. In Claude Code, `haiku`.
3. From the model list of the subagent tool that will run it: leaving out models described as
   legacy, previous-generation, preview, experimental, specialized (such as vision),
   completion-only, or for trivial or high-volume work, the one current general model described as
   for simpler or easier tasks rather than everyday or complex work.
4. Otherwise the current model at the current effort.

Never ask the user for a model. Effort: `medium` where the tool offers it, else the model's default;
none where the tool has no setting; with 4, the session's. On the line that reports the risk (in a
pull request description, the "Assessed by" line under it, where the template has one), give the
model and effort that ran. Only after a named model not found, add there that it was not found and
to check the one named in that file; only after 4, add that a model can be named in
`.drakom-ai/rules/review.md` or `AGENTS.md`.
