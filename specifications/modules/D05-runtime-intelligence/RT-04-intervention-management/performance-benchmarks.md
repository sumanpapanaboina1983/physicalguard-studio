# RT-04 · measurement protocol

**Specific workload** — Review the same pause at one millisecond before expiry and exactly at expiry in separate sessions. Reject another proposal with a reason. Compare against the same input, commit and environment on a fresh run.

Replay 100 ordered observations, then interleave duplicates and delays. Compare the final checkpoint, dropped count and command count. Any duplicate simulated effect blocks acceptance.

**Correctness check** — Compare event order with the expected state machine and audit actor. Advance the fake clock from one millisecond before expiration to equality between dialog open and confirm. Confirm no valid authorization survives. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
