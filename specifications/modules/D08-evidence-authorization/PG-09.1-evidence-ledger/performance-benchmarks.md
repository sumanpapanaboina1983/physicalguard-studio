# PG-09.1 · measurement protocol

**Specific workload** — Submit the same run and assertion twice. Change the verdict under the original key, then submit an independently executed run. Compare against the same input, commit and environment on a fresh run.

Race two clients on the same reviewed basis and inject an expiry at the exact cutoff. Count duplicate decisions, leaked records and stale approvals. Each must remain zero.

**Correctness check** — Rebuild the evidence list from raw trace receipts and compare IDs and original results. Replay a trace three times and ingest an independent rerun once. Compare row count, IDs and stored bytes from a second read. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
