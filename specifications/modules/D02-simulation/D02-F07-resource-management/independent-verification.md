# D02-F07 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D02-F07-resource-management.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Use two worker slots. Start A and B, queue C, kill B and deliver its final callback twice.
2. Measure live worker count and retained buffers after repeated resets. C acquires one slot, A keeps its state and peak active count stays at two. Terminating all work returns lease count to zero.
3. Use a two-slot pool with a third waiting job. Deliver crash and timeout for the same holder and check the waiting job starts only once. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Terminate the specific worker, reclaim its byte allocation once and admit the next eligible request.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/D02-F07/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
