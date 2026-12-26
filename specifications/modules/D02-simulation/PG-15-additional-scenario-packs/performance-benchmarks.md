# PG-15 · measurement protocol

**Specific workload** — Use a pack with names colliding with the base scenario, first without rights metadata and then with namespaced IDs and permission records. Compare against the same input, commit and environment on a fresh run.

Use seeds 17, 42 and 73 with three repeats per seed for stochastic behavior. Compare ordered discrete events, model version and normalized pose tolerances. After ten disposal cycles require no orphaned workers.

**Correctness check** — Run the original warehouse golden case before and after pack import. Activate a pack under a namespace, start a pinned experiment, disable the pack and verify base fixtures and old run replay remain available. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
