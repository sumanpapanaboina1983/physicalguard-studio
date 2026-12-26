# PG-04.2 · measurement protocol

**Specific workload** — Match a broad allow and a controlled-stock deny in both orders. Remove the site. Finally use ordinary stock with all mandatory controls. Compare against the same input, commit and environment on a fresh run.

Measure cold and warm evaluation on 1, 10 and 100 rules. Compare normalized results in reversed order. Any non-allow dispatch count above zero blocks release.

**Correctness check** — Run hand-authored truth table in both rule orders without importing evaluator code. Permute matching permit and denial rules and compare all outcomes. Remove context, then restore only the required control. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
