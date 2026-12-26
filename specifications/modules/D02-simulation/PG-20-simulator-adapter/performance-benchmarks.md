# PG-20 · measurement protocol

**Specific workload** — Use seed 17, 20 ms steps and 100 ticks. Run once headless and once with rendering throttled. Then block the worker asset. Compare against the same input, commit and environment on a fresh run.

Use seeds 17, 42 and 73 with three repeats per seed for stochastic behavior. Compare ordered discrete events, model version and normalized pose tolerances. After ten disposal cycles require no orphaned workers.

**Correctness check** — Compare worker event streams, peak memory and asset loading on Amplify preview. Compare seed 17 and two additional seeds against the free trajectory formula and measured stop contact. Block the worker import, retry and count remaining listeners. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
