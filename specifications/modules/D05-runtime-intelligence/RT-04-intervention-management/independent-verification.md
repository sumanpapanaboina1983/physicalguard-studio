# RT-04 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../RT-04-intervention-management.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Review the same pause at one millisecond before expiry and exactly at expiry in separate sessions. Reject another proposal with a reason.
2. Compare event order with the expected state machine and audit actor. Only the first can produce a valid authorization. The others preserve decision and time with no dispatch token. Local protective action remains independent.
3. Advance the fake clock from one millisecond before expiration to equality between dialog open and confirm. Confirm no valid authorization survives. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Close the old decision opportunity, refresh the incident and create a new proposal if still appropriate.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/RT-04/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
