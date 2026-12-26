# PG-02.4 · measurement protocol

**Specific workload** — Reverse the component list and change only manipulation controller 3.8.1 to 4.2.0. In a second copy remove its version. Compare against the same input, commit and environment on a fresh run.

Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate.

**Correctness check** — Compare against a manually labeled two-version fixture. Reorder all components, then change only the manipulation controller and remove a distinct dependency. Compare buckets with a hand-labeled union. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
