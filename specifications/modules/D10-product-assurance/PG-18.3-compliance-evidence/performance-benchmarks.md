# PG-18.3 · measurement protocol

**Specific workload** — Give the reviewer a register with installation proof copied into the usage row and a preview link from a different revision. Compare against the same input, commit and environment on a fresh run.

Rerun on an independent checkout or clean profile. Retain commit, environment, counts, failure traces and unknowns. No mandatory assertion may be skipped silently.

**Correctness check** — Have a second reader open every public artifact without owner access. Replace a usage link with the installation anchor and point deployment proof at a stale revision. Ensure both discrepancies remain visible after fixing only one. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
