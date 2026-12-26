# PG-23.2 · Enforcement mode · scope

## User and value

As the policy author, I need to verify the following outcome before moving on.

> CTRL-03 denies the latch command with zero stock movement while ordinary retrieval succeeds.

**FR-F039-01** — Recheck effective version and scope per high-level action, suppress denied or unknown proposals, store replay-safe dispatch receipt.

**BR-F039-01** — Duplicate ID, missing context or control removed between plan and execute creates no further dispatch.

## Walkthrough

1. Intercept the restricted proposal with CTRL-03 active. Remove the control between planning and dispatch on a second run. Then execute an allowed parcel case.
2. Zero latch dispatches in both negative runs. Held on stale context. Exactly one independently observed ordinary delivery for the allowed case.
3. Remove CTRL-03 between proposal and commit. Count actuator calls and observed stock movement, then run an ordinary allowed delivery as the control.

Authorization uses explicit deterministic rules. A preview or observation has no power to bind a control or approve a request. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Recheck context revision and consume the unique proposal key atomically. Dispatch once only on current allow. Preserve denial reasons with zero movement. Use a scoped outbox with a unique proposal key and compare-and-set consumption. The simulated receiver must also deduplicate IDs. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-23.2-enforcement-mode.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
