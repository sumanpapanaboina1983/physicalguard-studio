# PG-04.1 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-04.1-policy-studio.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Create a draft blocking a controlled item with no action selected. Restore the action and compare with current production policy.
2. Compare persisted published version with the draft before and after cancel. Inline error clears when fixed. Preview reports one changed outcome. Published head remains unchanged until explicit version publication.
3. Remove a required action, attempt publication, repair it and preview. Check the active policy revision after every click. Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Keep the draft editable and focus the invalid rule. Active policy continues unchanged.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-04.1/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
