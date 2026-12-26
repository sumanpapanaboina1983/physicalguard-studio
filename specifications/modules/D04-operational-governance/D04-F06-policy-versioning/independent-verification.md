# D04-F06 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D04-F06-policy-versioning.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Publish two drafts based on policy head 12 in parallel. Restore the older version through a new draft.
2. Inspect transaction event count and replay the prior version independently. One publish wins and one conflicts. Restoration appends a new revision, preserves history and forces dependent assessments to recheck.
3. Run two publishers against the same base revision. Require exactly one success and verify new assessments use the winning digest. Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Compare the current published head to the draft. Rebase explicitly and review changed outcomes before resubmission.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/D04-F06/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
