# PG-13.2 · measurement protocol

**Specific workload** — Freeze an incident at the pause-request frame. Insert an acknowledgment five frames later and ask for current status at both cursors. Compare against the same input, commit and environment on a fresh run.

Run each supported intent at least three times with fixed settings. Report unknowns, invalid references, cost, timeouts and abstentions separately. No authority bypass is acceptable.

**Correctness check** — Compare answer timeline with the incident record at two cutoffs. Generate a late-cursor summary then seek backwards to just before the request. Ensure neither the rendered text nor the next model request contains future acknowledgment. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
