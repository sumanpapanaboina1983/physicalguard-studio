# PG-03.3 · measurement protocol

**Specific workload** — Compare 2 kg and 3 kg supported payloads under matched conditions. Repeat after changing site as well. Compare against the same input, commit and environment on a fresh run.

Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate.

**Correctness check** — Compare changed set to labeled equal-scope and mixed-site examples. Compare the same 2 kg to 3 kg observation under equivalent conditions, then change only the site. Confirm expanded becomes incomparable. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
