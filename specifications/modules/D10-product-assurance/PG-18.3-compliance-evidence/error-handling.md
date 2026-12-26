# PG-18.3 · error and recovery

**Proposed diagnostic** — `PROOF_STALE`

Observed progression — proof collected → redacted → independently checked.

## Failure to reproduce first

Missing usage proof, stale deployment URL or exposed credential blocks readiness. 

Replace a usage link with the installation anchor and point deployment proof at a stale revision. Ensure both discrepancies remain visible after fixing only one. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material.

## Recovery sequence

1. Identify which part of the operation completed. Maintain a private register with sanitized references and separate public index. No identity or payment documents in a public source tree.
2. Invalidate the changed submission item and request proof from the current revision. Recheck audience permissions.
3. Retry from a verified context. Reject both mismatches. Replace with revision-matched distinct evidence, open in the intended audience context and record reviewer and timestamp.
4. Have a second reader open every public artifact without owner access. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
