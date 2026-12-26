# PG-02.1 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-02.1-machine-registry.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Register Atlas twice under the same external ID in A. Reuse that ID in B and fork a candidate in A.
2. Count distinct machines in storage and compare filtered result. One conflict in A. Separate scoped identity in B. Search in A returns the original machine with the candidate as a child.
3. Race two registrations for one external ID, then fork the winner and query search, inspector and fleet totals independently. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Open the existing authorized machine and offer a configuration fork. Do not silently attach or overwrite records.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-02.1/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
