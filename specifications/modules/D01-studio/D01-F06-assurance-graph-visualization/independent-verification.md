# D01-F06 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D01-F06-assurance-graph-visualization.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Focus AS-04 from the required-tests list, toggle to all nodes and return by keyboard. Hide the canvas.
2. Compare keyboard traversal to the versioned edge list. The linked list still contains the same affected nodes, explanatory edges and link to RT-2. Focus returns to the source row.
3. Compare AS-04 highlighted neighbors to the list, return from RT-2 and hide the canvas. Confirm focus and relationship direction remain intact. Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Open the equivalent relationship list at the selected ID. Retain unknown-edge warnings in both modes.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/D01-F06/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
