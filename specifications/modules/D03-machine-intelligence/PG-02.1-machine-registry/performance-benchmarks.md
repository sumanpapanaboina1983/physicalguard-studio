# PG-02.1 · measurement protocol

**Specific workload** — Register Atlas twice under the same external ID in A. Reuse that ID in B and fork a candidate in A. Compare against the same input, commit and environment on a fresh run.

Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate.

**Correctness check** — Count distinct machines in storage and compare filtered result. Race two registrations for one external ID, then fork the winner and query search, inspector and fleet totals independently. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
