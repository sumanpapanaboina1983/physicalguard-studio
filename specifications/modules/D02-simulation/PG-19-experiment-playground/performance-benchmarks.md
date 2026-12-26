# PG-19 · measurement protocol

**Specific workload** — Run two M-002 branches from seed 17. Cancel the candidate as its final observation is queued. Let baseline finish. Compare against the same input, commit and environment on a fresh run.

Use seeds 17, 42 and 73 with three repeats per seed for stochastic behavior. Compare ordered discrete events, model version and normalized pose tolerances. After ten disposal cycles require no orphaned workers.

**Correctness check** — Inspect both run snapshots and verify original evidence remains unchanged. Cancel the right lane while the left finishes. Replay the stale completion callback and confirm the stopped branch generates no new pass. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
