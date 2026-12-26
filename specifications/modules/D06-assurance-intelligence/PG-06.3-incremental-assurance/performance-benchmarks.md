# PG-06.3 · measurement protocol

**Specific workload** — Compute a cold assessment, change a single component, then calculate incremental and uncached results. Corrupt one dependency version in cache. Compare against the same input, commit and environment on a fresh run.

Compare incremental results to an independently enumerated cold graph at 10, 100 and 1000 nodes. Include a diamond and invalid cycle. Require identical mandatory sets or an explicit hold.

**Correctness check** — Run independent cold traversal across permuted change sequences and compare decision reasons. Run the same change sequence with and without a cache. Modify an evidence expiry without changing the controller, then corrupt a dependency digest. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
