# PG-29 · measurement protocol

**Specific workload** — Compare a 3-second violating variant to a 6-second compliant one with identical coverage, then omit one mandatory observation. Compare against the same input, commit and environment on a fresh run.

Record completed, failed, cancelled and missing IDs per cohort. Run matched repetitions under the same snapshot. No benefit claim survives a missed affected case or missing denominator.

**Correctness check** — Recompute the feasible set directly from mandatory constraints and inspect exclusions. Remove one mandatory case from the fastest alternative. Verify the comparison becomes unavailable instead of promoting a partly measured candidate. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
