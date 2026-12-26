# PG-23.2 · measurement protocol

**Specific workload** — Intercept the restricted proposal with CTRL-03 active. Remove the control between planning and dispatch on a second run. Then execute an allowed parcel case. Compare against the same input, commit and environment on a fresh run.

Measure cold and warm evaluation on 1, 10 and 100 rules. Compare normalized results in reversed order. Any non-allow dispatch count above zero blocks release.

**Correctness check** — Compare independent actuator spy count with proposals and post-step state. Remove CTRL-03 between proposal and commit. Count actuator calls and observed stock movement, then run an ordinary allowed delivery as the control. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
