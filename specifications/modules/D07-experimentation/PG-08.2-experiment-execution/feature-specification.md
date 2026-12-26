# PG-08.2 · Experiment execution · scope

## User and value

As the validation engineer, I need to verify the following outcome before moving on.

> Complete one behavior case and one governance case with independent trace links.

**FR-F057-01** — Lock input versions, queue bounded jobs, use the same runner for selected and full lists, persist per-run terminal outcomes.

**BR-F057-01** — Cancelling mid-suite preserves finished evidence and excludes pending items from passes.

## Walkthrough

1. Queue a behavior case and a governance case. Finish the first, interrupt the second and reconnect the viewer.
2. One terminal result and one unfinished case. Overall incomplete. No pass inferred for interrupted work. Retry under a new run ID.
3. Interrupt a mixed suite after the first completed job. Reconnect and reconcile every requested ID including unstarted and aborted cases.

Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Assign scoped jobs with time limits and collect independent evaluations keyed by case ID. Preserve completed results on cancellation. Reject unexpected IDs and conflicting duplicate evaluations. Store suite header, job attempts and terminal trace references separately. Retry creates a new attempt and never silently replaces accepted evidence. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-08.2-experiment-execution.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
