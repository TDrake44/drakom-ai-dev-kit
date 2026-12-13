# Project Context Adoption Plan

**Status:** Next: assessment drafted, nothing applied yet.

**Synopsis:** What project context this repository should keep, refine, add or omit, and why.

## Context

- Repository evidence:
- Existing agent context:
- Native verification commands:
- Constraints and unknowns:

## Assessment Entries

List every relevant source, or a bounded group of related sources, under Keep, Refine, Add, or Omit, one row per source: path, evidence, and decision. Include `.drakom-ai/plans/` and `.drakom-ai/specs/` even when search tools skip them because of `.gitignore`. Record the full set of fields below only for items being added or changed (Add, Refine); Keep and Omit rows need just the row and a one-line reason:

- Source path and evidence:
- Ownership (project-owned, kit skill or unknown):
- Decision and rationale:
- Destination or action (including "keep in place"):
- Dependencies (routes, scripts, companion files):
- Approval status:
- Verification:

## Keep

- Existing context to preserve unchanged.

## Refine

- Existing context to revise, and the exact owned file.

## Add

- Proposed rule or router change, or a suggested skill (its name and a one-line purpose; setup does not write skills). Draft rules from the setup skill's `references/rule-anatomy.md`.

## Omit

- Considered additions or existing context that do not justify their maintenance cost. Omit never means delete; omitted files stay in place unless removal is separately approved.

## Proposed Files and Interfaces

- Exact path:
- Ownership category:
- Inputs, outputs, and callers:

## Verification

- Paths to validate:
- Commands to run:
- References and skill names to resolve:

## Approval Gate

No project-owned rule or instruction file changes until the user explicitly approves the exact items above.

Keep the status line and each entry's approval status and verification current as entries are approved, deferred, skipped or applied; recording that needs no further approval. The status stays Next while any entry awaits a decision, is deferred, or is approved but not yet applied and verified. It turns Done only when every entry is applied and verified or skipped with its reason.
