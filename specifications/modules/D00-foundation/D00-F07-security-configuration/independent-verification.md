# D00-F07 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D00-F07-security-configuration.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Mint two guest scopes. Submit A’s candidate under B’s cookie and add reviewer=true to the payload.
2. Inspect scoped store and audit after two concurrent browser sessions. Deny and record no success. Use A with an expired cookie and expect 401. A new guest session cannot inherit A’s data.
3. Observe the same operation in two browser contexts. Confirm the foreign response reveals neither ownership nor the existence of the record. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Drop private projections immediately. Recreate a guest namespace only after user confirmation and never automatically replay a previous write.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/security-verification/<revision>/D00-F07/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
