# PG-24 · measurement protocol

**Specific workload** — Cut an M-001 recording before delivery. Seek beyond its final frame five times, then return to frame zero. Compare against the same input, commit and environment on a fresh run.

Use seeds 17, 42 and 73 with three repeats per seed for stochastic behavior. Compare ordered discrete events, model version and normalized pose tolerances. After ten disposal cycles require no orphaned workers.

**Correctness check** — Read stored terminal sequence, count controller calls during replay and compare evidence counts. Run the existing interrupted replay regression. Seek repeatedly past the stop and inspect controller spy, evidence count and latest displayed event. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
