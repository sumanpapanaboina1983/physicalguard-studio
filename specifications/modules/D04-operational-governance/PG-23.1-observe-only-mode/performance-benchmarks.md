# PG-23.1 · measurement protocol

**Specific workload** — Run a restricted proposal twice under sandbox observation. Replay its request with scope set to operational floor. Compare against the same input, commit and environment on a fresh run.

Measure cold and warm evaluation on 1, 10 and 100 rules. Compare normalized results in reversed order. Any non-allow dispatch count above zero blocks release.

**Correctness check** — Read proposed, evaluated and executed sequences and inspect gate eligibility. Submit the identical denied action to an isolated worker and a floor context. Verify the first yields a labeled observation and the second has zero dispatches. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
