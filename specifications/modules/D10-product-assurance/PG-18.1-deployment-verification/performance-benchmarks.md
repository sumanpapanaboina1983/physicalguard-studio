# PG-18.1 · measurement protocol

**Specific workload** — Use a clean signed-out profile on the public candidate. Load a worker, persist a scoped run, reload, then test a controlled preview with its worker asset omitted. Compare against the same input, commit and environment on a fresh run.

Rerun on an independent checkout or clean profile. Retain commit, environment, counts, failure traces and unknowns. No mandatory assertion may be skipped silently.

**Correctness check** — Repeat from an independent network and inspect application build stamp. Check the candidate from an independent network and repeat the cold-start flow after inactivity. Confirm rendered source labeling as well as asset responses. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
