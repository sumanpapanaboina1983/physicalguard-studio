# PG-04.2 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-04.2-policy-engine.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Match a broad allow and a controlled-stock deny in both orders. Remove the site. Finally use ordinary stock with all mandatory controls.
2. Run hand-authored truth table in both rule orders without importing evaluator code. Deny both overlapping cases. Missing required context holds. Ordinary retrieval permits under the allowed rule. Compare reasons and zero decision side effects.
3. Permute matching permit and denial rules and compare all outcomes. Remove context, then restore only the required control. Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Hold the request, expose missing facts and evaluate a new complete request before allowing any action.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-04.2/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
