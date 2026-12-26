# PG-06.2 · Evidence invalidation · scope

## User and value

As the assurance engineer, I need to verify the following outcome before moving on.

> EV-101 depends on controller and goes stale for v2, while matching camera-only EV-104 can transfer.

**FR-F053-01** — Compute candidate-relative stale, applicable, reusable or unknown states without updating original result rows.

**BR-F053-01** — Missing EV-104 cannot be marked reusable based on an existing fork.

## Walkthrough

1. Scope EV-101 to controller and EV-104 to camera. Change only controller, then remove EV-104 from the repository.
2. EV-101 is stale for v2. Camera is reusable only before removal. Historical ledger facts do not change. Missing proof blocks dependent reuse.
3. Delete EV-104 after the reuse index is built. Reload both gate and ledger to confirm missing proof is visible and approval cannot continue.

Unknown dependencies trigger broader testing or hold. Preserve original claims, explanations and historical evidence. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Evaluate impact and applicability for the target. Mark affected evidence stale, reject incompatible items and allow reuse only with explicit compatibility and sufficient trust. Key projections by target fingerprint and evidence ID. Recompute on removal, expiry and policy changes without rewriting historical evidence. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-06.2-evidence-invalidation.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
