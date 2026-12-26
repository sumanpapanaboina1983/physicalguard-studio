# PG-08.4 · error and recovery

**Proposed diagnostic** — `MAPPING_UNKNOWN`

Observed progression — requirements loaded → cases selected → coverage reconciled.

## Failure to reproduce first

An unmapped dependency cannot shrink the test set or silently grant eligibility. 

Allow a user to request only RT-2 under the normal policy. Compare the final included set to the policy invariant list and an exhaustive reference. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.

## Recovery sequence

1. Identify which part of the operation completed. Bind selection to snapshot, catalog, impact and policy versions. Store exclusions separately for verification against independent labels.
2. Expand to the complete pinned inventory. Hold if the available cases cannot cover all mandatory claims.
3. Retry from a verified context. Selector includes both tests with separate reasons. Unknown mapping expands to the full catalog or holds. Compare against independent labels.
4. Compare selected IDs with independently labeled expected IDs and exhaustive results. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
