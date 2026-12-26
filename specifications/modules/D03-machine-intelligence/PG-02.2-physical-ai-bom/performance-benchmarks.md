# PG-02.2 · measurement protocol

**Specific workload** — Serialize a two-component manifest, permute component order and import. Then give component B a dependency on nonexistent C. Compare against the same input, commit and environment on a fresh run.

Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate.

**Correctness check** — Independently validate the exported object and compare canonical components. Round-trip two manifests with reversed keys and equivalent components. Change only one version and require the digest to change. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
