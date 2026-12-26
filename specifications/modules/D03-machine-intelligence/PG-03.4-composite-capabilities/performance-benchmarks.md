# PG-03.4 · measurement protocol

**Specific workload** — Split the prerequisites for CAP-07 between two robots. Next supply the full ordered sequence on Atlas within one run. Compare against the same input, commit and environment on a fresh run.

Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate.

**Correctness check** — Compare a positive trace to one with only the cargo removal event deleted. Hold the primitive list constant while shuffling event order, changing one robot or extending the elapsed interval by one millisecond. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
