# PG-17.1 · measurement protocol

**Specific workload** — Complete J01–J06 in A with B open at welcome. Repeat after deliberately omitting the link to one required proof in a disposable fixture. Compare against the same input, commit and environment on a fresh run.

Rerun on an independent checkout or clean profile. Retain commit, environment, counts, failure traces and unknowns. No mandatory assertion may be skipped silently.

**Correctness check** — Re-run on a fresh checkout against independently fixed expected outcomes. Remove a required proof from a controlled seed then rerun the same browser path. Verify the gate and the assertion both prevent a false green. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
