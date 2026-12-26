# RT-09 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../RT-09-automatic-intervention.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Enable a scoped simulated pause and deliver one authorized trigger twice. Change the requested action to return, then expire the pause policy.
2. Confirm zero external transports and no automatic recovery in negative cases. At most one virtual pause via RT-05. Return and expired requests have no send. Record separate rejection reasons and disable the rule on reset.
3. Race two matching trigger events then expire authorization before the next episode. Require one simulated pause total and zero external calls. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Disarm immediately, preserve the pending incident and require authorized operator review.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/RT-09/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
