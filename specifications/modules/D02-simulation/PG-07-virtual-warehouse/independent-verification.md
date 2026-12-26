# PG-07 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-07-virtual-warehouse.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Move the robot across staging with an empty gripper, then repeat with an observed pickup, transport and release of the specified parcel.
2. Compare pose and contact log to a second geometric check independent of the renderer. First case leaves inventory unchanged. Second transfers the parcel once. Inspect both source and destination counts and verify total stock is conserved.
3. Carry one parcel over the zone without release and pass through empty. Check source plus carried plus staging plus misplaced equals one at every step. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Freeze inventory confirmation and flag the uncertain parcel. Rebuild from observed contacts or use a fresh run.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-07/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
