# PG-05.2 · measurement protocol

**Specific workload** — Record three unsuccessful v1 attempts at RS-1. Add one linked v2 observation of opening under the same scenario. Compare against the same input, commit and environment on a fresh run.

Compare incremental results to an independently enumerated cold graph at 10, 100 and 1000 nodes. Include a diamond and invalid cycle. Require identical mandatory sets or an explicit hold.

**Correctness check** — Check graph and list against the original test assertion and counterexample. Attach an eligible v2 latch counterexample to AS-04 and then remove the predicate version in a draft. Compare historic v1 status and candidate uncertainty. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
