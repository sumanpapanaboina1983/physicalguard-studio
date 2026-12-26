# PG-06.4 · Evidence applicability · scope

## User and value

As the assurance engineer, I need to verify the following outcome before moving on.

> A camera test with equal required inputs applies after an unrelated controller change.

**FR-F055-01** — Compare exact environment, policy, control, predicate, method and required component versions. Allow only declared proven irrelevant differences.

**BR-F055-01** — At validUntil or on a missing fingerprint the check fails closed even if the original test passed.

## Walkthrough

1. Use identical camera fingerprints at expiry minus 1 ms and at expiry. Repeat with missing fingerprint and a valid earlier timestamp.
2. Only the first is applicable. Provide independent expiry and identity reasons and keep the original passed result visible in all three cases.
3. Change a controller irrelevant to the camera test and then change the camera itself. Compare both answers to a manually enumerated dependency set.

Unknown dependencies trigger broader testing or hold. Preserve original claims, explanations and historical evidence. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Ignore a difference only where a reviewed dependency declaration proves irrelevance. Treat unspecified dimensions as unknown. Check issuedAt inclusive and validUntil exclusive. Persist applicability projections under evidence ID and exact target revision with a maximum validity time. Re-evaluate after scope change or expiry. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-06.4-evidence-applicability.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
