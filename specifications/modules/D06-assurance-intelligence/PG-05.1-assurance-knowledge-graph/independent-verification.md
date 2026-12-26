# PG-05.1 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-05.1-assurance-knowledge-graph.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Build controller → AS-04 → RT-2 → decision. Add an edge from decision back to the controller in the dependency relation.
2. Compare forward and reverse reachability with a manually enumerated graph. Traversal visits each once. Reject the invalid cycle before commit. Confirm the existing valid path remains available through the linked list.
3. Add a descriptive reference back to an earlier claim and a separate dependency cycle. Reject the dependency cycle while preserving safe traversal of descriptive links. Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Return the cycle path, preserve the previous graph and allow the author to repair the dependency.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-05.1/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
