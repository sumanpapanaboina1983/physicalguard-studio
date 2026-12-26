# PG-26 · measurement protocol

**Specific workload** — Run branches X and Y with seed 17 and separate stores. Terminate X after tick 30, leaving Y active. Compare against the same input, commit and environment on a fresh run.

Record completed, failed, cancelled and missing IDs per cohort. Run matched repetitions under the same snapshot. No benefit claim survives a missed affected case or missing denominator.

**Correctness check** — Compare categorical outcomes and peak worker counts with serial control. Run the same inputs serially and with concurrent workers, force reverse completion order and terminate one branch midway. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
