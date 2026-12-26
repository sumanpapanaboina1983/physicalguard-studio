# D09-F06 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D09-F06-ai-evaluation-provenance.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Replay stored output for the same model and prompt as a previous live call. Set remaining live allowance to zero.
2. Reconcile recorded calls to metered counts and test for sensitive values in logs. Replay remains labeled with original reference and zero new invocations. Live attempt is denied. Verify no prompt secrets appear in the exported record.
3. Run a recording with the same provider identifier as a live response while live budget is disabled. Inspect both provider call count and visible source. Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Suppress live claims and block the call until the template, model and authorized input references are available.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/D09-F06/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
