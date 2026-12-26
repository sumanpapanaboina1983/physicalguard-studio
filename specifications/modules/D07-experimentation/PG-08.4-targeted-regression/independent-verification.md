# PG-08.4 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-08.4-targeted-regression.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Label AS-04 as affected and RT-1 as invariant. Submit a user-selected list containing only RT-2. Add an unmapped dependency.
2. Compare selected IDs with independently labeled expected IDs and exhaustive results. Selector includes both tests with separate reasons. Unknown mapping expands to the full catalog or holds. Compare against independent labels.
3. Allow a user to request only RT-2 under the normal policy. Compare the final included set to the policy invariant list and an exhaustive reference. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Expand to the complete pinned inventory. Hold if the available cases cannot cover all mandatory claims.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-08.4/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
