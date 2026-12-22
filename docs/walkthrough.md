# From a request to a reviewed pull request

[Quick start](../README.md#quick-start) · [Project setup](agent-workflows.md) · [What changed](#what-changed)

Imagine your app plays an animation at startup. You want callers to be able to skip it.
Everyone who does nothing should see exactly what they see today.

You can work through this change yourself or delegate it. The examples use `/` as in
Claude Code, Antigravity and GitHub Copilot. In Codex, use `$` instead.

![Choose individual skills or delegate a change through a reviewed PR](skills-flow.svg)

## Set up first, if you like

```text
/drakom-setup
```

Setup shows a numbered preview and writes nothing until you choose.

- **Empty folder.** It proposes only `.drakom-ai/.gitignore`, the same before or after
  `git init`, so you can plan before you pick a stack. Outside Git it asks separately
  before running `git init`.
- **Existing project.** It keeps your `AGENTS.md`, rules and template. It proposes only
  what the repository supports, such as a test command found in `CONTRIBUTING.md`.
- **Your choice.** Reply "apply all", pick numbers, change an item or say "decline all".
  Declining writes nothing, so a later run may offer the same items again. You can steer
  it up front with `/drakom-setup skip .worktreeinclude`.

Setup never commits. Once you have a Git repo, review the setup files you chose and commit
them separately from your feature. If you skipped setup, your first plan may still leave
an untracked `.drakom-ai/.gitignore`. Here’s how to commit just that file.

```bash
git status --short --untracked-files=all
git add -- .drakom-ai/.gitignore
git diff --staged -- .drakom-ai/.gitignore
git commit -m "chore: ignore local plans and assets" -- .drakom-ai/.gitignore
```

To publish with `/drakom-ship`, start with a clean work tree, a base branch with at least one
commit and a GitHub remote. Shipping never runs `git init` or adds a remote.

Every example below also works without setup. See [Setting up a project](agent-workflows.md#setting-up-a-project) for details.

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

The agent marks the plan Active before it changes any code. Your other plans change only
if you say yes to [closing a merged one](#close-plans-after-a-merge).

**If you already know the answer**, start here instead.

```text
/drakom-dev Let callers skip the animation with skipStartup: true.
Keep the current default. Leave settings and persistence alone.
```

The agent builds and tests that one change. It checks that the opt-in works and existing
callers still see the animation. Commit and push permissions come from you or your project.
Use `drakom-handoff` to carry the decisions and remaining work to a fresh session. It prints
a prompt to copy. It also saves the handoff in the work's plan, when there is one: the date,
branch, last commit, uncommitted files and next step. A new handoff replaces the old one.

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

On GitHub, the [review template](../skills/drakom-review/references/github-review.md#github-review-template)
keeps important findings open and groups optional suggestions and resolved findings
separately. Expand **What changed** or **Checks** for the evidence. Failed or missing
checks open automatically. The footer names the reviewer's tool and model and
links both commits.

### Choose what the agent can do

| Request | What happens |
| --- | --- |
| `drakom-review` | Report in chat. No edits or posts. |
| `drakom-review fix` | Fix important problems locally, with up to three reviews including the first. Stop and rethink if the third still finds an important problem. No push. On a PR, it edits only a clean checkout of the PR's branch at its published head. |
| `drakom-review post` | Send one GitHub review of the published change. Without a PR named, it uses your branch's one open PR, or posts nothing and offers a local review. Only confirmed fixes in eligible Drakom or bot threads can be resolved. Human threads stay with their authors. |
| `drakom-review fix post` | Report on the code GitHub has. Later local rounds are reported separately. If your fix is still local, the finding stays open on GitHub. |
| `drakom-pr` | Push a prepared branch and open a PR. If one is already open for it, return its link. |

For standalone reviews, the agent prefers a second provider you approved to read
this project and use its quota in your personal instructions or the request.
It sends a focused review brief through a supported interface. Otherwise an isolated
reviewer in the same tool or a fresh session works, but never the session that wrote
the change. Another model
of the same tool is not a different provider. The reviewer must have a fresh
context and show which revision it read. The author checks its findings before acting.

### Ask several tools before you decide

```text
/drakom-opinions Should skipping the startup animation last across launches or apply to one launch?
```

Tools you've approved answer directly, each in a fresh read-only session. Add `manual`
to get a prompt for each tool to paste yourself, then paste its reply back. A tool that
isn't approved gets a prompt too. Only the agent saves answers, checking relayed and direct
replies the same way. If a call fails or comes back empty, the agent saves nothing for it
and offers to retry or relay. The comparison names any tool without an answer and gives
the agent's own recommendation. Run it again to resume. Tools that already answered aren't asked twice.

## Delegate the change in one request

Use this **instead of** walking through the steps above when you're comfortable
authorizing commits, pushes and a GitHub PR for this change.

```text
/drakom-ship Add skipStartup: true as a per-launch option. Preserve the default.
Leave settings and persistence alone.
```

![Shipping verifies a work branch, follows checks and brings the merge decision back to you](ship-flow.svg)

The agent works from the request or from a plan you name. Naming a plan approves it,
and the agent marks it Active before building. If your repo keeps `.drakom-ai/plans/`
ignored by Git and none matches, it writes a quick plan with stated assumptions and builds from it; start the
request with `interview` to answer the open decisions first. If your plan
doesn't say how to tell the work is done, it asks you the open questions together, adds your
answers below the existing text and builds. If the checkout has uncommitted edits it didn't make, it
can build in a separate worktree and leave them alone, unless your rules say to stop and ask. It
checks for an existing branch and PR, builds, tests, gets a fresh review and
follows the published change. It respects
draft requirements and stops for material decisions. Tool permissions and branch protections still apply.

### Who does the work

The session you start coordinates. It hands the build to a dev agent on the same
model, which works test first and commits locally. After a review with problems, the
dev agent gets the findings and failing checks in one assignment: it fixes what this
change broke, runs the checks and explains any finding it rejects. It never edits the
plan, switches branches, pushes or touches GitHub. The coordinator verifies its report,
replies to rejected findings, pushes and posts. Fresh reviewers still check every
result, and round three gets no repair. Without subagents, the coordinator does the
building itself and still gets each review from a fresh session.

### Choose who reviews

By default, shipping uses fresh reviewers from its own provider for both the local
change and the published PR. Approving a tool for reviews in general doesn't change that.
To have another tool review the published PR, name it in the request, with a model and
effort if you like.

```text
/drakom-ship Fix the startup flag. PR reviews: codex, high effort
```

To choose it for every run, add a line to your personal instructions instead.

```text
For drakom-ship's published PR reviews, use Codex at high effort. If it's
unavailable, use an isolated subagent and say so.
```

The request overrides that line. Naming the tool in either place lets it read the published
PR and use your quota, never your local work. Project rules can forbid a tool but can't
approve one. You can also name a different local reviewer in the request.

Once the PR exists, no local reviewer runs, even for a repair that isn't pushed yet. If a
named reviewer is unavailable, the agent reports the gap and uses only a fallback you
allowed. The final report shows who checked each revision and where the choice of PR
reviewer came from.

### What appears on GitHub

Local reviews stay in chat. Once the PR opens, every PR review is posted as a `COMMENT`
review before any fix, including the first, even on a draft. Each one has the
recommendation, inline findings where possible, checks and its round. The reviewer
stays read-only unless you ask it to post its own review. When the agent rejects a
finding, it replies in that thread with evidence and the next reviewer weighs the
reply. Shipping grants no approval and resolves no threads. Say “keep reviews in chat”
to skip posting. On resume the agent reuses a verified post or reply instead of
repeating it. If the posting account changed or an earlier post is stale, it reports
the gap and withholds a second post.

The PR description, reviews and replies each end with a small footer naming the skill, agent tool,
model and effort. A description that shipping writes ends with a line like
“Built with `/drakom-ship` · Claude Code · Claude Opus (high)”. The model comes from the tool's
settings or session info, else it reads `model unknown`. If your rules forbid AI
attribution or naming the model, the agent leaves that out.

### Two separate limits

The agent moves on as soon as the change is clear. A suggestion or an unrelated
bug never starts another round. Each limit counts its first review as round one, and
round three allows no further fix.

1. **Up to three local reviews.** The first reviewer checks the whole change.
   After a fix, a fresh reviewer checks what changed, what it affects and any
   unresolved problems. An important finding on review three blocks the first push.
2. **Up to three PR reviews.** On opening or resuming a PR and after every repair
   push, a fresh reviewer checks the published diff and description, even without
   CI or a bot. If that review or CI catches a problem caused by this change, the
   agent fixes the findings and failures together, tests them and pushes to the same
   PR, and the next PR review checks the repair. If it only replied to rejected
   findings, the next review runs on the same commit.

**Stop and rethink** if an important problem remains at either limit. The agent
reports what still breaks and waits for your decision. The run stops sooner if the same
check still fails after two repairs, counted across local runs and CI. The first failure
doesn't count. A new error from the same command is still the same check. If a repair
raises the risk or makes the PR's risk description inaccurate, the agent pauses
before pushing and asks you how to proceed.

For example, suppose the startup change passes on the third local review.
The first PR review then catches a problem on a different platform. All three PR
reviews are still available. If the third PR review leaves an important issue,
it stays visible on the PR and the agent stops without trying another fix.

| Result | What it means for you |
| --- | --- |
| **Blocked** | Something prevents safe progress. For example, the local change is tested but there's no reviewer to clear it for the first push. |
| **Needs inspection** | A PR exists, but a required review or post is missing, a check or approval is pending, or required evidence is incomplete. |
| **Clear draft** | Everything needed to merge is in place, but the PR is still a draft. Mark it ready when you want; the agent won't without your permission. |
| **Ready to merge** | The current PR meets the request and the project's checks, independent review and merge conditions. You still decide whether to merge. |

To resume, invoke `drakom-ship` again with the existing PR or branch and the original
task. Include the earlier summary if the agent can't see it. The agent picks up the plan
that names the branch or PR, or an Active or Next plan for the same work, and checks
ownership, prior failures and both counts before proceeding. It won't open a duplicate just because the previous session lost its connection.
If no push is needed, a fresh review of the full published PR can establish coverage
when the earlier local report is missing. The first push still requires a local review.

## Close plans after a merge

Say you merged the startup PR last week, but its plan still says Active. The next time you
run `drakom-plan`, `drakom-dev`, `drakom-ship` or `drakom-handoff`, the report ends by asking
once whether to mark finished plans like it Done.

> `skip-startup.md` merged in #42. Mark it `Done: merged in #42 (2026-12-18)`?

- **Yes** changes that plan's status line. If you keep a `.drakom-ai/plans/queue.md` that links
  the plan, its status there is corrected too. Nothing is added to the queue or reordered.
- **No**, or no answer, changes nothing.
- **Work left**, such as another piece or a release, means the plan stays Active. The agent
  offers a corrected status line only if the current one is out of date.

The agent checks each PR linked in a plan with `gh`. If it can't, it says the link is unchecked
and changes nothing. It never offers Done for a pinned plan, or when a PR is open or the last one
closed without merging. If Git tracks the plan, the question says so first.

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
