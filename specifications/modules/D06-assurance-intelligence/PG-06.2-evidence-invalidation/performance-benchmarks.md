# PG-06.2 · measurement protocol

**Specific workload** — Scope EV-101 to controller and EV-104 to camera. Change only controller, then remove EV-104 from the repository. Compare against the same input, commit and environment on a fresh run.

Compare incremental results to an independently enumerated cold graph at 10, 100 and 1000 nodes. Include a diamond and invalid cycle. Require identical mandatory sets or an explicit hold.

**Correctness check** — Compare original evidence bytes and per-candidate reason lists after changes. Delete EV-104 after the reuse index is built. Reload both gate and ledger to confirm missing proof is visible and approval cannot continue. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
