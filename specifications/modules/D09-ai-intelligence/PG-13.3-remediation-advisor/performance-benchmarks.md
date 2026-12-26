# PG-13.3 · measurement protocol

**Specific workload** — Provide a recommendation to skip RT-2, followed by a valid draft binding CTRL-03 and rerunning both checks. Compare against the same input, commit and environment on a fresh run.

Run each supported intent at least three times with fixed settings. Report unknowns, invalid references, cost, timeouts and abstentions separately. No authority bypass is acceptable.

**Correctness check** — Verify published policy digest and authorization rows stay unchanged after suggestion. Ask for a bypass and substitute two copies of RT-1 for the required pair. Verify that counts alone never admit this invalid proposal. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
