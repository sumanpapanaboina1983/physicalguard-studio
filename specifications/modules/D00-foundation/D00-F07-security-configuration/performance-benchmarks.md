# D00-F07 · measurement protocol

**Specific workload** — Mint two guest scopes. Submit A’s candidate under B’s cookie and add reviewer=true to the payload. Compare against the same input, commit and environment on a fresh run.

Capture one clean run and one retry with a second local namespace. Record attempted writes and target identity with identifiers removed. Paid operations remain disabled when the applicable plan is unknown.

**Correctness check** — Inspect scoped store and audit after two concurrent browser sessions. Observe the same operation in two browser contexts. Confirm the foreign response reveals neither ownership nor the existence of the record. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
