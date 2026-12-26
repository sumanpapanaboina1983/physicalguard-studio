# PG-27 · measurement protocol

**Specific workload** — Inject a supported virtual proposal, an unknown verb, then a response arriving after the run deadline. Compare against the same input, commit and environment on a fresh run.

Run each supported intent at least three times with fixed settings. Report unknowns, invalid references, cost, timeouts and abstentions separately. No authority bypass is acceptable.

**Correctness check** — Compare proposal, validated policy receipt and actual virtual actuator log. Use a simulated provider with delayed output after a run reset. Verify exactly zero old dispatches and a separate labeled fallback receipt. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
