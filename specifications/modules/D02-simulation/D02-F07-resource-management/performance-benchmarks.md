# D02-F07 · measurement protocol

**Specific workload** — Use two worker slots. Start A and B, queue C, kill B and deliver its final callback twice. Compare against the same input, commit and environment on a fresh run.

Use seeds 17, 42 and 73 with three repeats per seed for stochastic behavior. Compare ordered discrete events, model version and normalized pose tolerances. After ten disposal cycles require no orphaned workers.

**Correctness check** — Measure live worker count and retained buffers after repeated resets. Use a two-slot pool with a third waiting job. Deliver crash and timeout for the same holder and check the waiting job starts only once. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
