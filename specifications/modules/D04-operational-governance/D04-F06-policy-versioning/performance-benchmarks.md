# D04-F06 · measurement protocol

**Specific workload** — Publish two drafts based on policy head 12 in parallel. Restore the older version through a new draft. Compare against the same input, commit and environment on a fresh run.

Measure cold and warm evaluation on 1, 10 and 100 rules. Compare normalized results in reversed order. Any non-allow dispatch count above zero blocks release.

**Correctness check** — Inspect transaction event count and replay the prior version independently. Run two publishers against the same base revision. Require exactly one success and verify new assessments use the winning digest. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
