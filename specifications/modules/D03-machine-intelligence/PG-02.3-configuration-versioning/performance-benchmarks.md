# PG-02.3 · measurement protocol

**Specific workload** — Send two different edits against head revision 7. After the first commits, submit the original request again with the same key. Compare against the same input, commit and environment on a fresh run.

Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate.

**Correctness check** — Compare v1 snapshot, passport and floor binding before and after fork. Submit concurrent edits to revision 7 then retry the winner after the head changes. Verify one child and no inherited site approval. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
