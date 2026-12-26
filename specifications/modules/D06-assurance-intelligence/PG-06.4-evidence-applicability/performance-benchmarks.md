# PG-06.4 · measurement protocol

**Specific workload** — Use identical camera fingerprints at expiry minus 1 ms and at expiry. Repeat with missing fingerprint and a valid earlier timestamp. Compare against the same input, commit and environment on a fresh run.

Compare incremental results to an independently enumerated cold graph at 10, 100 and 1000 nodes. Include a diamond and invalid cycle. Require identical mandatory sets or an explicit hold.

**Correctness check** — Hand-label a cross-product of same, changed, missing and expired dimensions. Change a controller irrelevant to the camera test and then change the camera itself. Compare both answers to a manually enumerated dependency set. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
