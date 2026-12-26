# D00-F08 · measurement protocol

**Specific workload** — Run the pipeline against one failing assertion, an empty required suite and a corrected fixture on three temporary revisions. Compare against the same input, commit and environment on a fresh run.

Capture one clean run and one retry with a second local namespace. Record attempted writes and target identity with identifiers removed. Paid operations remain disabled when the applicable plan is unknown.

**Correctness check** — Inspect the CI exit code on a deliberately failing temporary branch. Simulate an empty report returned with exit zero and a required suite reported as skipped. Both must keep preview promotion closed. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
