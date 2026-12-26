# PG-17.3 · error and recovery

**Proposed diagnostic** — `MEASUREMENT_INCOMPLETE`

Observed progression — workload frozen → sampled → reconciled → reported.

## Failure to reproduce first

Missing billing data is unmeasured. Unbounded workers or quota overrun fails the gate. 

For samples numbered 1 through 30 milliseconds require nearest-rank p95 of 29 ms. Remove billing and compare the same run without implying zero cost. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material.

## Recovery sequence

1. Identify which part of the operation completed. Write a raw sample file, environment manifest, calculation script version and sanitized billing reference. Exclude warmups from distributions and preserve failed attempts separately.
2. Label missing figures unmeasured, retain all raw observations and rerun the same workload on the pinned environment.
3. Retry from a verified context. Show count, p50 and p95 with raw samples and units. Missing cost remains unknown. Keep billed usage and local resource estimates in separate columns.
4. Recalculate medians and totals from retained samples and dated billing view. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
