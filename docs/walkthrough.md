# From a request to a reviewed pull request

[Quick start](../README.md#quick-start) · [Project setup](agent-workflows.md) · [What changed](#what-changed)

Imagine your app plays an animation at startup. You want callers to be able to skip it.
Everyone who does nothing should see exactly what they see today.

You can work through this change yourself or delegate it. The examples use `/` as in
Claude Code, Antigravity and GitHub Copilot. In Codex, use `$` instead.

![Choose individual skills or delegate a change through a reviewed PR](skills-flow.svg)

## Take one step at a time

**If the decision is still open**, start with a plan.

```text
/drakom-plan Should the startup animation be optional? Keep existing behavior by default.
```

The agent checks the project and recommends answers to the decisions it needs from you.
For example, should the choice last across launches? Suppose you decide on a per-launch
option. A settings screen and saved preferences can wait. The agent writes the plan locally
and stops with the next step. Use `quick` if you'd prefer a draft with stated assumptions.

The plan stays Next until you approve it. To approve it, name it in your build request.

```text
/drakom-dev Build the first piece of .drakom-ai/plans/skip-startup.md.
```

The agent marks the plan Active before it changes any code. It leaves your other plans alone.

**If you already know the answer**, start here instead.

```text
/drakom-dev Let callers skip the animation with skipStartup: true.
Keep the current default. Leave settings and persistence alone.
```

The agent builds and tests that one change. It checks that the opt-in works and existing
callers still see the animation. Commit and push permissions come from you or your project.
Use `drakom-handoff` to carry the decisions and remaining work to a fresh session.

## Get a review you can act on

```text
/drakom-review Check this branch. Only an explicit true should skip the animation.
```

The reviewer checks the whole change in chat, even if another tool already reviewed
the same commit under your account. The risk check estimates what could go wrong.
The reviewer separately examines the behavior and evidence.

![Full review and follow-up lead to a recommendation, with optional fix and post actions](review-flow.svg)

Suppose the change accepts any truthy value. Here's an example of the part you'd act on.

> **Changes recommended**
>
> `startup.js:2` skips the animation when a caller passes the string `"false"`.
> That caller should still see it. Compare the option with the Boolean `true`.

After fixing it, ask for a follow-up.

```text
/drakom-review continue from your previous review in this chat.
```

You can also supply a link to a specific posted Drakom review. The reviewer checks
the fixes, anything they affect and outstanding problems. An unchanged commit can
still have an unresolved problem. If the previous review can't be verified or the
target branch has moved, the agent explains why it is reviewing everything again.

A typical summary after the fix might read like this.

> **Approval recommended**
>
> The default is preserved. The regression test passes for the string `"false"`.
>
> **Optional suggestion** · `startup.test.js:6` could name the input in the test title.

Suppose the follow-up finds the same kind of problem again, with `"0"` now skipping the
animation. The report then suggests one test, lint rule or project rule to catch it, such as
a test that tries several non-Boolean values. Nothing is added unless you agree, and the
suggestion never adds a review round.

The full report includes which version was checked, by whom, the risk and the checks.
**Needs a closer look** means there's a gap, such as a test that couldn't run.
A recommendation never supplies a required GitHub approval.

### Choose what the agent can do

| Request | What happens |
| --- | --- |
| `drakom-review` | Report in chat. No edits or posts. |
| `drakom-review fix` | Fix important problems locally, with up to three reviews including the first. Stop and rethink if the third still finds an important problem. No push. |
| `drakom-review post` | Send one GitHub review of the published change. Only confirmed fixes in eligible Drakom or bot threads can be resolved. Human threads stay with their authors. |
| `drakom-review fix post` | Report on the code GitHub has. If your fix is still local, the finding stays open on GitHub. |
| `drakom-pr` | Push a prepared branch and open a PR. If one is already open for it, return its link. |

If you approve a second tool to read this project and use its quota, in your
personal instructions or the request, the agent sends it a focused review brief
through a supported interface. Otherwise an isolated reviewer in the same tool or
a fresh session works, but never the session that wrote the change. Another model
of the same tool is not a different provider. The reviewer must have a fresh
context and show which revision it read. The author checks its findings before acting.

For a design question, `/drakom-opinions` asks your approved tools the same question
directly and compares their answers. Add `manual` to relay the prompts yourself.

## Delegate the change in one request

Use this **instead of** walking through the steps above when you're comfortable
authorizing commits, pushes and a GitHub PR for this change.

```text
/drakom-ship Add skipStartup: true as a per-launch option. Preserve the default.
Leave settings and persistence alone.
```

![Shipping verifies a work branch, follows checks and brings the merge decision back to you](ship-flow.svg)

The agent can use a plan you've approved or work directly from the request. It
marks the plan Active before building. It checks for an existing branch and PR,
builds, tests, gets a fresh review and follows the published change. It respects
draft requirements and stops for material decisions. Tool permissions and branch protections still apply.

### Two separate limits

The agent moves on as soon as the change is clear. A suggestion or an unrelated
bug never starts another round.

1. **Up to three local reviews.** The first reviewer checks the whole change.
   After a fix, a fresh reviewer checks what changed, what it affects and any
   unresolved problems. An important finding on review three blocks the first push.
2. **Up to three GitHub repairs.** The first push uses no attempts. If review or CI
   catches a problem caused by this change, the agent fixes it, tests it and
   gets the fix reviewed before pushing to the same PR. That uses one attempt,
   even if verification catches a defect and the agent withholds the push.

**Stop and rethink** if an important problem remains at either limit. The agent
reports what still breaks and waits for your decision. A repeated failure of
the same check stops the run sooner. If a repair raises the risk or makes the
PR's risk description inaccurate, the agent pauses before pushing and asks you
how to proceed.

For example, suppose the startup change passes on the third local review.
GitHub then catches a problem on a different platform. All three GitHub
attempts are still available. If the third repair leaves an important issue,
the agent stops without trying a fourth fix.

| Result | What it means for you |
| --- | --- |
| **Blocked** | Something prevents safe progress. For example, the local change is tested but there's no reviewer to clear it for the first push. |
| **Needs inspection** | A PR exists, but it's a draft, a required check or approval is pending, or evidence is incomplete. |
| **Ready to merge** | The current PR meets the request and the project's checks, independent review and merge conditions. You still decide whether to merge. |

To resume, invoke `drakom-ship` again with the existing PR or branch and the original
task. Include the earlier summary if the agent can't see it. The agent checks ownership,
prior failures and both counts before proceeding. It won't open a duplicate just because
the previous session lost its connection.

## What changed

| Previously | Now |
| --- | --- |
| Several skills ended by asking which step or session to start next. | Standalone requests end at the requested result. One explicit ship request authorizes the routine steps together. |
| An earlier review under the same GitHub account could narrow what the next tool saw. | Start with the whole change. Name an earlier review to continue it. |
| A report could say “No open issues” above a nit and count PR wording edits alongside bugs. | The recommendation leads. Suggestions are optional. A materially misleading description gets one correction. Editorial changes stay out of fix counts. |
| Opening a PR could create a preference file even after declining a template. | Opening uses a fallback in memory. Install templates through setup. Declining that offer writes no preference. |
| Reusing a risk result could depend on the last commit alone. | Check both sides of the change and the working tree. A local fix cannot resolve a remote finding. |
| The kit's own project rules prohibited calling a second tool for review. | An authorized, supported reviewer can work from a fresh brief. The separate blind risk check stays in the current tool here. |
| `drakom-opinions` needed you to relay every prompt. | It asks the tools you approve directly and gives you prompts to relay for the rest. |

**What stays optional.** No new service, provider registry or background process
is required. Use `drakom-setup` for project rules and `drakom-cleanup` to inspect
local plans and older opinion folders. A ship run follows checks during that
session. It does not keep watching after the session ends.
