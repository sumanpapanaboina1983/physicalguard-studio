# RT-06 · measurement protocol

**Specific workload** — Open two incidents on separate missions. Recover the first and replay its recovery event in the second viewer. Compare against the same input, commit and environment on a fresh run.

Replay 100 ordered observations, then interleave duplicates and delays. Compare the final checkpoint, dropped count and command count. Any duplicate simulated effect blocks acceptance.

**Correctness check** — Read incident history after a new mission and ensure original records persist. Open a separate episode on a second machine and replay the first recovery twice. Check task count and preserved independent episode state. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
