# D00-F09 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D00-F09-cost-monitoring.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Set a synthetic monthly allowance of 10 units with 9 spent. Race two one-unit reservations with distinct IDs.
2. Reconcile metered events with billing records, indicating lag and credits. At most one reservation commits. Retrying the winner does not spend again. Confirm the local lab opens with the remote path disabled.
3. Race two independent callers for the last unit, retry the winning key and reconcile a delayed provider receipt without double counting. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Disable optional cloud work, retain uncertain reservations and reconcile actual provider usage before reopening.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/deployment-verification/<revision>/D00-F09/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
