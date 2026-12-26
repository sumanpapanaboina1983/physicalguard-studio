# PG-07 · measurement protocol

**Specific workload** — Move the robot across staging with an empty gripper, then repeat with an observed pickup, transport and release of the specified parcel. Compare against the same input, commit and environment on a fresh run.

Use seeds 17, 42 and 73 with three repeats per seed for stochastic behavior. Compare ordered discrete events, model version and normalized pose tolerances. After ten disposal cycles require no orphaned workers.

**Correctness check** — Compare pose and contact log to a second geometric check independent of the renderer. Carry one parcel over the zone without release and pass through empty. Check source plus carried plus staging plus misplaced equals one at every step. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
