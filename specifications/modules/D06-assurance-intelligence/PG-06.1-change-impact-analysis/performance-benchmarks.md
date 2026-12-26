# PG-06.1 · measurement protocol

**Specific workload** — Create two paths from the controller to RT-2 plus an unrelated camera node. Mark one edge predicate unknown. Compare against the same input, commit and environment on a fresh run.

Compare incremental results to an independently enumerated cold graph at 10, 100 and 1000 nodes. Include a diamond and invalid cycle. Require identical mandatory sets or an explicit hold.

**Correctness check** — Compare visited IDs against hand-labeled controller and unrelated-component changes. Construct a diamond with two paths to RT-2, then remove one edge and compare reverse traversal to the manually enumerated target set. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
