# PG-08.4 · measurement protocol

**Specific workload** — Label AS-04 as affected and RT-1 as invariant. Submit a user-selected list containing only RT-2. Add an unmapped dependency. Compare against the same input, commit and environment on a fresh run.

Record completed, failed, cancelled and missing IDs per cohort. Run matched repetitions under the same snapshot. No benefit claim survives a missed affected case or missing denominator.

**Correctness check** — Compare selected IDs with independently labeled expected IDs and exhaustive results. Allow a user to request only RT-2 under the normal policy. Compare the final included set to the policy invariant list and an exhaustive reference. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
