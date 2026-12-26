# PG-18.3 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-18.3-compliance-evidence.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Give the reviewer a register with installation proof copied into the usage row and a preview link from a different revision.
2. Have a second reader open every public artifact without owner access. Reject both mismatches. Replace with revision-matched distinct evidence, open in the intended audience context and record reviewer and timestamp.
3. Replace a usage link with the installation anchor and point deployment proof at a stale revision. Ensure both discrepancies remain visible after fixing only one. Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Invalidate the changed submission item and request proof from the current revision. Recheck audience permissions.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/hackathon-compliance/<revision>/PG-18.3/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
