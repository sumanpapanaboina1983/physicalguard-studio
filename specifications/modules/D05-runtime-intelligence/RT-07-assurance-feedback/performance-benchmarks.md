# RT-07 · measurement protocol

**Specific workload** — Attach an M-001 pass from before the incident, a newer pass from another robot, then a fresh matching pass. Compare against the same input, commit and environment on a fresh run.

Replay 100 ordered observations, then interleave duplicates and delays. Compare the final checkpoint, dropped count and command count. Any duplicate simulated effect blocks acceptance.

**Correctness check** — Compare claim status with independent evidence times and scope tuple. Submit valid evidence for another robot and a pre-incident pass. Neither can resolve this task. Confirm an independently rerun assessment after a valid follow-up. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
