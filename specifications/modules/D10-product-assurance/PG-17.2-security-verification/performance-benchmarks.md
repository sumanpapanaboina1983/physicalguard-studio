# PG-17.2 · measurement protocol

**Specific workload** — Run a permission matrix over guest A, guest B and scoped reviewer using fresh, expired and replayed decisions in a local test tenant. Compare against the same input, commit and environment on a fresh run.

Rerun on an independent checkout or clean profile. Retain commit, environment, counts, failure traces and unknowns. No mandatory assertion may be skipped silently.

**Correctness check** — Check direct scoped store counts and redacted access logs after attempted writes. Repeat the expired and cross-workspace reads during reset, then verify the original valid session can access only its own remaining records. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
