# PG-17.4 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-17.4-visual-accessibility.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. At 390×844 and 1280×800, navigate from guide to approval by keyboard. Repeat with reduced motion and no WebGL.
2. Review each viewport and keyboard video manually with baseline IDs. Each visible result has text. Focus returns after cancel. Attach screenshots before and after. A hidden confirmation button fails despite a small pixel difference.
3. Clip the confirmation button in a disposable sample style and hide the status label. A small diff percentage must not hide either failure. Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Keep the approved baseline, fix the obstruction and recapture the same cursor and viewport for independent review.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/visual-verification/<revision>/PG-17.4/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
