# RT-05 · measurement protocol

**Specific workload** — Stub one successful simulated send, lose the acknowledgment and repeat the identical command ID. Later deliver the matching acknowledgment twice. Compare against the same input, commit and environment on a fresh run.

Replay 100 ordered observations, then interleave duplicates and delays. Compare the final checkpoint, dropped count and command count. Any duplicate simulated effect blocks acceptance.

**Correctness check** — Compare transport spy and observed robot motion with the command log. Interrupt the acknowledgment after the simulated receiver commits. Retry the same request and confirm the receiver sees one command only. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
