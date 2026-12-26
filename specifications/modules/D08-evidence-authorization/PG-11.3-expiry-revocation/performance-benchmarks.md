# PG-11.3 · measurement protocol

**Specific workload** — Use an injected clock at validUntil minus 1 ms, exactly validUntil and 1 ms later. Independently revoke an otherwise fresh record and restore CTRL-03. Compare against the same input, commit and environment on a fresh run.

Race two clients on the same reviewed basis and inject an expiry at the exact cutoff. Count duplicate decisions, leaked records and stale approvals. Each must remain zero.

**Correctness check** — Advance an independent test clock and compare historical record with use-time answers. Advance the exact clock through expiry, then remove CTRL-03 on another issued record. Revoke, restore the control and confirm historical bytes and current denial. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
