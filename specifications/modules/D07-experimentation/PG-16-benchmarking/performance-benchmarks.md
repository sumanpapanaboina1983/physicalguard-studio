# PG-16 · measurement protocol

**Specific workload** — Use four passing reference cases A–D. Mark B and D affected. Select B and D, then select B alone with the same gate. Compare against the same input, commit and environment on a fresh run.

Record completed, failed, cancelled and missing IDs per cohort. Run matched repetitions under the same snapshot. No benefit claim survives a missed affected case or missing denominator.

**Correctness check** — Recalculate set differences and timing medians from raw exports without selector logic. Force a missing affected passing case while both releases are held. Confirm the claim of reduction is suppressed despite identical gate status. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
