# PG-23.1 · Observe only mode · scope

## User and value

As the policy author, I need to verify the following outcome before moving on.

> M-002 v2 records would-deny and independently observed access in a sandbox.

**FR-F038-01** — Verify isolated virtual context first, log decision and permit a bounded simulated attempt for discovery only.

**BR-F038-01** — Floor mode cannot opt into observe-only. Discovery results cannot fulfill enforced requirements.

## Walkthrough

1. Run a restricted proposal twice under sandbox observation. Replay its request with scope set to operational floor.
2. Record distinct policy and observed outcomes only in the sandbox. Reject the floor request before dispatch. Neither trace may satisfy the enforcement check.
3. Submit the identical denied action to an isolated worker and a floor context. Verify the first yields a labeled observation and the second has zero dispatches.

Authorization uses explicit deterministic rules. A preview or observation has no power to bind a control or approve a request. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Evaluate the proposal and record the would-be verdict before allowing an isolated virtual effect. Enforce requests delegate to PG-23.2. No immediate evidence credit is granted. Freeze sandbox and mode at run creation. Record proposal, counterfactual verdict and observed outcome under distinct IDs. Never expose an external transport. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-23.1-observe-only-mode.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
