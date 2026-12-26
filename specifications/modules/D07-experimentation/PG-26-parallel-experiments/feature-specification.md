# PG-26 · Parallel experiments · scope

## User and value

As the validation engineer, I need to verify the following outcome before moving on.

> Two variants start from the same seed and changing one leaves the other intact.

**FR-F061-01** — Clone immutable inputs into independent worker leases, enforce per-session caps, clean resources and compare sequential versus concurrent outcomes.

**BR-F061-01** — Worker crash or cancellation releases only its own lease and cannot report pass.

## Walkthrough

1. Run branches X and Y with seed 17 and separate stores. Terminate X after tick 30, leaving Y active.
2. Compare Y to an isolated reference run. X remains incomplete and cannot release Y’s lease. Cleanup leaves zero workers.
3. Run the same inputs serially and with concurrent workers, force reverse completion order and terminate one branch midway.

Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Admit through the resource supervisor. Maintain bounded concurrency, per-job deadlines and deterministic reporting order independent of completion order. Keep a branch-to-lease mapping plus an immutable terminal record. Reconcile callbacks using branch ID and generation. Never retry by overwriting a finished branch. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-26-parallel-experiments.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
