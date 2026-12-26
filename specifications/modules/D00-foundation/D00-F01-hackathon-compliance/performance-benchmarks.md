# D00-F01 · measurement protocol

**Specific workload** — Use the 11 HC rows with one declared category. Remove HC03 and duplicate HC02. Compare against the same input, commit and environment on a fresh run.

Capture one clean run and one retry with a second local namespace. Record attempted writes and target identity with identifiers removed. Paid operations remain disabled when the applicable plan is unknown.

**Correctness check** — Compare tracker manually with the current submission form. Compare a five-person dry run with a six-person one, then change a valid category to an unlisted tag without changing the count. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
