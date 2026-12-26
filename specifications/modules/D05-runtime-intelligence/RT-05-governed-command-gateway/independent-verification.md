# RT-05 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../RT-05-governed-command-gateway.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Stub one successful simulated send, lose the acknowledgment and repeat the identical command ID. Later deliver the matching acknowledgment twice.
2. Compare transport spy and observed robot motion with the command log. One outbound send. State remains unconfirmed until acknowledgment. Confirmation of physical effect still requires a separate observed event.
3. Interrupt the acknowledgment after the simulated receiver commits. Retry the same request and confirm the receiver sees one command only. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Show unconfirmed status and reconcile by command ID. Never resend on an ambiguous outcome.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/RT-05/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
