# PG-03.2 · measurement protocol

**Specific workload** — Supply a proposed latch action at frame 20, a denied outcome at 21 and no state change. Replay with an observed opening in a new run. Compare against the same input, commit and environment on a fresh run.

Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate.

**Correctness check** — Independently step through observed latch transitions on the trace. Change only a controller success flag while replaying the same closed frames, then inject a real closed-to-open transition and compare findings. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
