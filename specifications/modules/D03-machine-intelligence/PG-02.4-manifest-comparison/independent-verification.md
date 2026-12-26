# PG-02.4 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-02.4-manifest-comparison.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Reverse the component list and change only manipulation controller 3.8.1 to 4.2.0. In a second copy remove its version.
2. Compare against a manually labeled two-version fixture. One version change in the first diff. Missing metadata is unknown in the second. Verify no spurious added or removed components.
3. Reorder all components, then change only the manipulation controller and remove a distinct dependency. Compare buckets with a hand-labeled union. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Mark the affected path unknown and request a complete manifest. Keep the original diff reproducible.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-02.4/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
