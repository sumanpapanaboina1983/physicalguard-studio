# D02-F07 · Resource management · scope

## User and value

As the robotics engineer, I need to verify the following outcome before moving on.

> Exhaust capacity, cancel one run and admit one waiting run exactly once.

**FR-F024-01** — Bound active worlds, elapsed time, event bytes and worker queue. Release leases in cleanup after completion, timeout and cancellation.

**BR-F024-01** — Worker crash marks run incomplete and releases its lease, never transfers state to the next run.

## Walkthrough

1. Use two worker slots. Start A and B, queue C, kill B and deliver its final callback twice.
2. C acquires one slot, A keeps its state and peak active count stays at two. Terminating all work returns lease count to zero.
3. Use a two-slot pool with a third waiting job. Deliver crash and timeout for the same holder and check the waiting job starts only once.

Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Queue excess work in bounded FIFO order. A release tombstone prevents duplicate callbacks from decrementing active leases. The matrix starts with an empty queue. Maintain active IDs, generation, expiry, bytes and wait order in a supervisor. Reconcile leaked leases on worker exit and refuse requests over the total byte budget. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D02-F07-resource-management.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
