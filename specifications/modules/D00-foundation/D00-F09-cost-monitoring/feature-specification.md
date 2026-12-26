# D00-F09 · Cost monitoring · scope

## User and value

As the delivery engineer, I need to verify the following outcome before moving on.

> At the last permitted unit exactly one call succeeds and later optional work is disabled.

**FR-F009-01** — Record service quotas, establish a dated bill baseline, gate optional calls with an atomic usage counter and configure alerts before first deploy.

**BR-F009-01** — Unknown allowance or concurrent exhaustion denies paid paths without losing the local demo.

## Walkthrough

1. Set a synthetic monthly allowance of 10 units with 9 spent. Race two one-unit reservations with distinct IDs.
2. At most one reservation commits. Retrying the winner does not spend again. Confirm the local lab opens with the remote path disabled.
3. Race two independent callers for the last unit, retry the winning key and reconcile a delayed provider receipt without double counting.

Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target. Keep the work in its operator or engineering workflow. Do not add a navigation destination.

## Decision boundary

Atomically reserve if used plus outstanding reservations plus requested units fit. Bind the reservation to an idempotency key and input digest. Create a per-period counter and reservation journal with unique operation key. Hold uncertain provider charges for reconciliation rather than freeing on timeout. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D00-F09-cost-monitoring.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
