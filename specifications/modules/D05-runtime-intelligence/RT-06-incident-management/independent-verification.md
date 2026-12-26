# RT-06 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../RT-06-incident-management.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Open two incidents on separate missions. Recover the first and replay its recovery event in the second viewer.
2. Read incident history after a new mission and ensure original records persist. Close only the first operational episode. Exactly one route-verification task remains for it. Second episode retains its original status.
3. Open a separate episode on a second machine and replay the first recovery twice. Check task count and preserved independent episode state. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Refresh the episode timeline, resolve duplicate event IDs and retry only an uncommitted transition.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/RT-06/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
