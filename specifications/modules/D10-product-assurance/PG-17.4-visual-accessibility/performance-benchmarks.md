# PG-17.4 · measurement protocol

**Specific workload** — At 390×844 and 1280×800, navigate from guide to approval by keyboard. Repeat with reduced motion and no WebGL. Compare against the same input, commit and environment on a fresh run.

Rerun on an independent checkout or clean profile. Retain commit, environment, counts, failure traces and unknowns. No mandatory assertion may be skipped silently.

**Correctness check** — Review each viewport and keyboard video manually with baseline IDs. Clip the confirmation button in a disposable sample style and hide the status label. A small diff percentage must not hide either failure. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
