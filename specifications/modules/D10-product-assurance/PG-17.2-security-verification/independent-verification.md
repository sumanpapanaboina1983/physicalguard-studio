# PG-17.2 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-17.2-security-verification.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Run a permission matrix over guest A, guest B and scoped reviewer using fresh, expired and replayed decisions in a local test tenant.
2. Check direct scoped store counts and redacted access logs after attempted writes. Only the assigned reviewer and valid fingerprint can commit. Reject foreign lookups without subject data. Inspect redacted audit entries for forbidden successes.
3. Repeat the expired and cross-workspace reads during reset, then verify the original valid session can access only its own remaining records. Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Block promotion, protect diagnostic material and rerun both the denied and allowed paths after repair.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/security-verification/<revision>/PG-17.2/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
