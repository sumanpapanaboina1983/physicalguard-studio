# RT-08 · measurement protocol

**Specific workload** — Use a recorded pose at (1,2) m with a known map translation of (3,0) m and zero rotation. Remove the frame mapping. Compare against the same input, commit and environment on a fresh run.

Replay 100 ordered observations, then interleave duplicates and delays. Compare the final checkpoint, dropped count and command count. Any duplicate simulated effect blocks acceptance.

**Correctness check** — Replay the same recording through a reference transform and compare poses. Replay recorded samples twice, remove the transform for one sample and inspect redraw, quarantine count and the absence of transport publishers. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
