# PG-04.3 · measurement protocol

**Specific workload** — Test one candidate in test scope and floor scope. Toggle a hypothetical authorization on and off. Reload actual controls. Compare against the same input, commit and environment on a fresh run.

Measure cold and warm evaluation on 1, 10 and 100 rules. Compare normalized results in reversed order. Any non-allow dispatch count above zero blocks release.

**Correctness check** — Compare decision trace to stored rule version and count mutations before and after. Change the hypothetical grant in Lab, switch to floor then inspect CTRL-03 and current decision fingerprint from another session. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
