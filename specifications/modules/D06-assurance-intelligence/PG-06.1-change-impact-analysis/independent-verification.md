# PG-06.1 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-06.1-change-impact-analysis.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Create two paths from the controller to RT-2 plus an unrelated camera node. Mark one edge predicate unknown.
2. Compare visited IDs against hand-labeled controller and unrelated-component changes. Deduplicate RT-2 while keeping both explanations. Broaden checks for the unknown path. Retain independent camera evidence only where applicability is proven.
3. Construct a diamond with two paths to RT-2, then remove one edge and compare reverse traversal to the manually enumerated target set. Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Mark the uncertain branch, expand verification and refuse a narrower claim until the predicate is resolved.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-06.1/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
