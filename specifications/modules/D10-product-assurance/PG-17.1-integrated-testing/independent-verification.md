# PG-17.1 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-17.1-integrated-testing.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Complete J01–J06 in A with B open at welcome. Repeat after deliberately omitting the link to one required proof in a disposable fixture.
2. Re-run on a fresh checkout against independently fixed expected outcomes. First run preserves B. Second run fails the appropriate gate assertion with trace and fixture identifier. Restore the fixture without editing the assertion.
3. Remove a required proof from a controlled seed then rerun the same browser path. Verify the gate and the assertion both prevent a false green. Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Preserve the trace and reproduce from a new profile. Never skip the failed chapter to make the suite green.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/end-to-end-tests/<revision>/PG-17.1/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
