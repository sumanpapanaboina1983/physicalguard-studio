# PG-04.1 · measurement protocol

**Specific workload** — Create a draft blocking a controlled item with no action selected. Restore the action and compare with current production policy. Compare against the same input, commit and environment on a fresh run.

Measure cold and warm evaluation on 1, 10 and 100 rules. Compare normalized results in reversed order. Any non-allow dispatch count above zero blocks release.

**Correctness check** — Compare persisted published version with the draft before and after cancel. Remove a required action, attempt publication, repair it and preview. Check the active policy revision after every click. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
