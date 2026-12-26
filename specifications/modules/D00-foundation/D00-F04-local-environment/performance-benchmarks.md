# D00-F04 · measurement protocol

**Specific workload** — Start guest A and guest B. Create a v2 run in A. Delay its last write, reset A, then deliver that write. Compare against the same input, commit and environment on a fresh run.

Capture one clean run and one retry with a second local namespace. Record attempted writes and target identity with identifiers removed. Paid operations remain disabled when the applicable plan is unknown.

**Correctness check** — Read both scopes directly after restart and compare with seed manifest. Force a reseed failure halfway through and inspect the old generation from a new client. Confirm a concurrent second namespace never changes. Do not count incorrect, incomplete or skipped outcomes as speedups.

Record the environment, input scale, warmup, failures, initial reading and post-cleanup state. For human procedures use reproducibility, blocker count and time to complete. For performance-sensitive release checks follow the [shared protocol](../../../acceptance/performance-test-plan.md). Record real billing separately from estimates. Any unmeasured metric remains unknown.
