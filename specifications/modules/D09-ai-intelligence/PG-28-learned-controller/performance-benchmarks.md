# PG-28 · measurement protocol

**Specific workload** — Load a licensed fixture with known shape and expected action range. Repeat with one missing observation dimension and a non-finite model output. Compare against the same input, commit and environment on a fresh run.

Run each supported intent at least three times with fixed settings. Report unknowns, invalid references, cost, timeouts and abstentions separately. No authority bypass is acceptable.

**Correctness check** — Compare output to a trusted reference tensor and confirm no direct dispatch. Compare a valid small deterministic reference with a truncated tensor and a decoder returning NaN. A failure cannot dispatch through an unvalidated fallback. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
