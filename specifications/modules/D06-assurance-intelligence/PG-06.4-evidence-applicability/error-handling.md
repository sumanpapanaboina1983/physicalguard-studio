# PG-06.4 · error and recovery

**Proposed diagnostic** — `FINGERPRINT_UNKNOWN`

Observed progression — scope pinned → dimensions compared → applicable or blocked.

## Failure to reproduce first

At validUntil or on a missing fingerprint the check fails closed even if the original test passed. 

Change a controller irrelevant to the camera test and then change the camera itself. Compare both answers to a manually enumerated dependency set. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure.

## Recovery sequence

1. Identify which part of the operation completed. Persist applicability projections under evidence ID and exact target revision with a maximum validity time. Re-evaluate after scope change or expiry.
2. Reject reuse, expose the missing dependency and revalidate from a complete observation.
3. Retry from a verified context. Only the first is applicable. Provide independent expiry and identity reasons and keep the original passed result visible in all three cases.
4. Hand-label a cross-product of same, changed, missing and expired dimensions. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
