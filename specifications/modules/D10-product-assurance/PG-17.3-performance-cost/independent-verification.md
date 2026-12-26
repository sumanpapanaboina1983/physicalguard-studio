# PG-17.3 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-17.3-performance-cost.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Use five warmups and 30 measured visits for a fixed route on one documented device. Remove the billing export in a second report.
2. Recalculate medians and totals from retained samples and dated billing view. Show count, p50 and p95 with raw samples and units. Missing cost remains unknown. Keep billed usage and local resource estimates in separate columns.
3. For samples numbered 1 through 30 milliseconds require nearest-rank p95 of 29 ms. Remove billing and compare the same run without implying zero cost. Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Label missing figures unmeasured, retain all raw observations and rerun the same workload on the pinned environment.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/deployment-verification/<revision>/PG-17.3/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
