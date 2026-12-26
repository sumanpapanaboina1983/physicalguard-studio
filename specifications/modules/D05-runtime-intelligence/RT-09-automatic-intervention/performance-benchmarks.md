# RT-09 · measurement protocol

**Specific workload** — Enable a scoped simulated pause and deliver one authorized trigger twice. Change the requested action to return, then expire the pause policy. Compare against the same input, commit and environment on a fresh run.

Replay 100 ordered observations, then interleave duplicates and delays. Compare the final checkpoint, dropped count and command count. Any duplicate simulated effect blocks acceptance.

**Correctness check** — Confirm zero external transports and no automatic recovery in negative cases. Race two matching trigger events then expire authorization before the next episode. Require one simulated pause total and zero external calls. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
