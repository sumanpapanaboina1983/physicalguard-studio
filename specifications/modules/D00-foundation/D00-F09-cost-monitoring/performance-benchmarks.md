# D00-F09 · measurement protocol

**Specific workload** — Set a synthetic monthly allowance of 10 units with 9 spent. Race two one-unit reservations with distinct IDs. Compare against the same input, commit and environment on a fresh run.

Capture one clean run and one retry with a second local namespace. Record attempted writes and target identity with identifiers removed. Paid operations remain disabled when the applicable plan is unknown.

**Correctness check** — Reconcile metered events with billing records, indicating lag and credits. Race two independent callers for the last unit, retry the winning key and reconcile a delayed provider receipt without double counting. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
