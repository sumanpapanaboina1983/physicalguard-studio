# PG-08.1 · measurement protocol

**Specific workload** — Publish two versions of a controlled-access scenario, both referencing AS-04. Query the older pinned version then try adding it a second time. Compare against the same input, commit and environment on a fresh run.

Record completed, failed, cancelled and missing IDs per cohort. Run matched repetitions under the same snapshot. No benefit claim survives a missed affected case or missing denominator.

**Correctness check** — Compare exported IDs with the reviewed scenario inventory and identify uncovered claims. Query AS-04, attempt an unsupported duplicate and open an older revision. Verify the prior expected outcomes did not change. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
