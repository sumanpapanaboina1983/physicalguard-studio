# D01-F04 · measurement protocol

**Specific workload** — Select Atlas, then Relay. Deliver a delayed Atlas update after Relay becomes active. Remove the latest Relay pose. Compare against the same input, commit and environment on a fresh run.

After ten route changes count retained animation loops, listeners and canvas instances against baseline. Block duplicate subscriptions, clipped primary controls and lost keyboard focus.

**Correctness check** — Read selected pose and timestamp against a separate per-robot trace. Rapidly alternate Atlas and Relay during an update, then unplug the selected sample stream. Match inspector values against the two source sequences. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
