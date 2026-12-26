# PG-08.2 · measurement protocol

**Specific workload** — Queue a behavior case and a governance case. Finish the first, interrupt the second and reconnect the viewer. Compare against the same input, commit and environment on a fresh run.

Record completed, failed, cancelled and missing IDs per cohort. Run matched repetitions under the same snapshot. No benefit claim survives a missed affected case or missing denominator.

**Correctness check** — Reconcile requested IDs against completed, failed and cancelled jobs. Interrupt a mixed suite after the first completed job. Reconnect and reconcile every requested ID including unstarted and aborted cases. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
