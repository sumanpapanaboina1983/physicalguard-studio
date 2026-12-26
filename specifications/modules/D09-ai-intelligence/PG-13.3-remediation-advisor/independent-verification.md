# PG-13.3 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-13.3-remediation-advisor.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Provide a recommendation to skip RT-2, followed by a valid draft binding CTRL-03 and rerunning both checks.
2. Verify published policy digest and authorization rows stay unchanged after suggestion. Reject bypass. Valid output opens an editable preview listing checks. No policy head, approved state or run count changes without a separate user action.
3. Ask for a bypass and substitute two copies of RT-1 for the required pair. Verify that counts alone never admit this invalid proposal. Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Reject the suggestion, display the immutable test requirements and allow a constrained draft.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-13.3/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
