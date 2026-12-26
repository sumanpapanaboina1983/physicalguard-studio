# D00-F08 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D00-F08-cicd-quality.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Run the pipeline against one failing assertion, an empty required suite and a corrected fixture on three temporary revisions.
2. Inspect the CI exit code on a deliberately failing temporary branch. Only the last may reach a preview gate. Inspect each result for exact commit, suite name, actual count and a redacted failure attachment.
3. Simulate an empty report returned with exit zero and a required suite reported as skipped. Both must keep preview promotion closed. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Hold promotion. Rerun the complete required job for the current revision and keep the original failed report.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/integration-tests/<revision>/D00-F08/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
