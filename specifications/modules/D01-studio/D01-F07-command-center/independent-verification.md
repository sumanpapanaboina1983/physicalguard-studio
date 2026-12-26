# D01-F07 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D01-F07-command-center.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Start with two active identities. Fork Atlas twice in disposable scopes and deliver an older summary after the current one.
2. Reconcile filtered cards with scoped record counts at the same revision. Count identities once per workspace. Cross-check held configurations from the scoped assessment list and suppress stale summary updates.
3. Open a held card during a fork then change filters. Compare the visible total to independently counted IDs at that revision. Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Ignore the delayed revision and request the current scoped count without replacing it with zero.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/D01-F07/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
