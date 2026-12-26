# PG-05.1 · measurement protocol

**Specific workload** — Build controller → AS-04 → RT-2 → decision. Add an edge from decision back to the controller in the dependency relation. Compare against the same input, commit and environment on a fresh run.

Compare incremental results to an independently enumerated cold graph at 10, 100 and 1000 nodes. Include a diamond and invalid cycle. Require identical mandatory sets or an explicit hold.

**Correctness check** — Compare forward and reverse reachability with a manually enumerated graph. Add a descriptive reference back to an earlier claim and a separate dependency cycle. Reject the dependency cycle while preserving safe traversal of descriptive links. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
