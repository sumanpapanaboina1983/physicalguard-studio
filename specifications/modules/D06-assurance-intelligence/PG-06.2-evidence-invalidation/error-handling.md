# PG-06.2 · error and recovery

**Proposed diagnostic** — `PROOF_REMOVED`

Observed progression — evidence discovered → applicability evaluated → projected.

## Failure to reproduce first

Missing EV-104 cannot be marked reusable based on an existing fork. 

Delete EV-104 after the reuse index is built. Reload both gate and ledger to confirm missing proof is visible and approval cannot continue. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure.

## Recovery sequence

1. Identify which part of the operation completed. Key projections by target fingerprint and evidence ID. Recompute on removal, expiry and policy changes without rewriting historical evidence.
2. Clear reuse for this target and request a replacement. Preserve the earlier historic assessment.
3. Retry from a verified context. EV-101 is stale for v2. Camera is reusable only before removal. Historical ledger facts do not change. Missing proof blocks dependent reuse.
4. Compare original evidence bytes and per-candidate reason lists after changes. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
