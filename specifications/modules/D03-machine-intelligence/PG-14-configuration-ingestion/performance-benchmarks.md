# PG-14 · measurement protocol

**Specific workload** — Ingest source A event 42 three times, last with a different version. Ingest source B event 42 independently. Compare against the same input, commit and environment on a fresh run.

Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate.

**Correctness check** — Compare CLI and UI outputs on a fixed manifest pair and verify retry counts. Replay source A event 42 after the head changed, then send source B event 42. Confirm the two source namespaces do not share receipts. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
