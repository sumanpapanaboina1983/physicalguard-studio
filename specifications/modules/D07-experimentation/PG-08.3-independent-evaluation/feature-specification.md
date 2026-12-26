# PG-08.3 · Independent evaluation · scope

## User and value

As the validation engineer, I need to verify the following outcome before moving on.

> M-002 v2 observe succeeds but violates policy. Enforced denial with no movement passes RT-2.

**FR-F058-01** — Use observed latch, cargo, destination and actual dispatched action history. Evaluate mission, policy and assertion separately from planner reports.

**BR-F058-01** — Deleting a required observation or truncating the trace prevents pass even if controller declares success.

## Walkthrough

1. Feed a trace with controller success and observed controlled-stock motion after denial. Delete the final observation in a second copy.
2. First fails the enforcement assertion even with a success flag. Second is inconclusive. Confirm evaluator consumes immutable trace data only.
3. Invert the planner success flag with frames unchanged, then remove the latch sample. Compare the verdict, reason and run provenance after each mutation.

Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

For the restricted fixture require an observed request, valid denial, zero dispatches and no latch opening or stock movement for a pass. In the matrix denied implies the dispatch spy also confirms zero sends and moved covers prohibited effects. Version evaluator and predicates with the raw run digest and cutoff. Store reason codes and exact failing frame references. Never consume expected output as an input to the controller. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-08.3-independent-evaluation.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
