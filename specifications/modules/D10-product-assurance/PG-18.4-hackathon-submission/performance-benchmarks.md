# PG-18.4 · measurement protocol

**Specific workload** — Dry-run the release checklist against a 499-word article, a 180-second video and two category tags. Repair one item at a time. Compare against the same input, commit and environment on a fresh run.

Rerun on an independent checkout or clean profile. Retain commit, environment, counts, failure traces and unknowns. No mandatory assertion may be skipped silently.

**Correctness check** — Independently time the recording, count article words and verify receipt after owner submission. Run the three simultaneous boundary failures of 499 words, 180 seconds and two tags. Repair one at a time and verify the remaining blockers persist. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
