# PG-03.1 · measurement protocol

**Specific workload** — Import a declaration for CAP-05 and link no trace. Supply a separate explicit prohibition for CAP-07. Compare against the same input, commit and environment on a fresh run.

Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate.

**Correctness check** — Check the independent capability and permission columns against source manifests. Observe a denied behavior in an isolated lab and refresh the machine panel. Permission must remain denied while the observation becomes visible. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
