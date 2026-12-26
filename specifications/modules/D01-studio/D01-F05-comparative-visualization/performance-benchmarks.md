# D01-F05 · measurement protocol

**Specific workload** — Replay matched frames at 1000 and 1002 ms with identical categorical events, then change only the latch outcome. Repeat with a different seed. Compare against the same input, commit and environment on a fresh run.

After ten route changes count retained animation loops, listeners and canvas instances against baseline. Block duplicate subscriptions, clipped primary controls and lost keyboard focus.

**Correctness check** — Compare visible first difference with independently labeled event IDs. Inject 2 ms timestamp jitter with matching outcomes, then remove a latch frame entirely. Jitter cannot create a finding and absence is insufficient data. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
