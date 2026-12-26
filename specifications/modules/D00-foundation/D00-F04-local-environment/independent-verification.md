# D00-F04 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D00-F04-local-environment.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Start guest A and guest B. Create a v2 run in A. Delay its last write, reset A, then deliver that write.
2. Read both scopes directly after restart and compare with seed manifest. Reject the old generation, preserve B byte for byte and show A the two seed machines with no v2 approval.
3. Force a reseed failure halfway through and inspect the old generation from a new client. Confirm a concurrent second namespace never changes. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Abort the partial transaction, preserve the previous workspace, and retry with the same signed seed revision or verified local digest.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/visual-verification/<revision>/D00-F04/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
