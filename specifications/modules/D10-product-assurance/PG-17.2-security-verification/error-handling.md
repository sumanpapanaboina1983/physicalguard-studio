# PG-17.2 · error and recovery

**Proposed diagnostic** — `BOUNDARY_FAILURE`

Observed progression — scopes seeded → boundary exercised → store verified.

## Failure to reproduce first

Cross-scope references, expired session and replayed approval cannot create decision or disclose records. 

Repeat the expired and cross-workspace reads during reset, then verify the original valid session can access only its own remaining records. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material.

## Recovery sequence

1. Identify which part of the operation completed. Retain role labels, expected response category, observed counts and redacted correlation IDs. Never save credentials or full session headers.
2. Block promotion, protect diagnostic material and rerun both the denied and allowed paths after repair.
3. Retry from a verified context. Only the assigned reviewer and valid fingerprint can commit. Reject foreign lookups without subject data. Inspect redacted audit entries for forbidden successes.
4. Check direct scoped store counts and redacted access logs after attempted writes. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
