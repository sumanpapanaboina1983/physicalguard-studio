# RT-02 · measurement protocol

**Specific workload** — Use a lane from (0,0) to (4,0) in metres. Measure (2,2), then (7,4), then replace the lane with a single point. Compare against the same input, commit and environment on a fresh run.

Replay 100 ordered observations, then interleave duplicates and delays. Compare the final checkpoint, dropped count and command count. Any duplicate simulated effect blocks acceptance.

**Correctness check** — Use hand-computed line, bend, endpoint and degenerate examples. Use the three-four-five triangle beyond either end. A line-only implementation would incorrectly return four at the far endpoint. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
