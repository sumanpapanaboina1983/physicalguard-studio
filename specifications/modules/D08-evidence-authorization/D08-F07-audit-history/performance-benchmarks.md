# D08-F07 · measurement protocol

**Specific workload** — Commit a candidate, roll back a review and retry its successful replacement twice. Reload via a two-row audit cursor. Compare against the same input, commit and environment on a fresh run.

Race two clients on the same reviewed basis and inject an expiry at the exact cutoff. Count duplicate decisions, leaked records and stale approvals. Each must remain zero.

**Correctness check** — Reconcile committed entity changes and audit sequence on separate reads. Force an audit write failure, retry after rollback, then page the journal while a second commit occurs. Check no missing or duplicated original records. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
