# D09-F06 · measurement protocol

**Specific workload** — Replay stored output for the same model and prompt as a previous live call. Set remaining live allowance to zero. Compare against the same input, commit and environment on a fresh run.

Run each supported intent at least three times with fixed settings. Report unknowns, invalid references, cost, timeouts and abstentions separately. No authority bypass is acceptable.

**Correctness check** — Reconcile recorded calls to metered counts and test for sensitive values in logs. Run a recording with the same provider identifier as a live response while live budget is disabled. Inspect both provider call count and visible source. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
