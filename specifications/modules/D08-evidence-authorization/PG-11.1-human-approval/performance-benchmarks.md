# PG-11.1 · measurement protocol

**Specific workload** — Two tabs open the same eligible fingerprint. Change a control before confirming tab A. Refresh tab B and reject with a reason. Compare against the same input, commit and environment on a fresh run.

Race two clients on the same reviewed basis and inject an expiry at the exact cutoff. Count duplicate decisions, leaked records and stale approvals. Each must remain zero.

**Correctness check** — Race two writes on separate connections and independently count committed decisions. Pause at confirmation, change the policy from a second connection and resume. Check zero approvals, refresh the review and force a concurrent double-click. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
