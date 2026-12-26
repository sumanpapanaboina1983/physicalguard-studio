# D01-F01 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D01-F01-design-system.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Load a held, eligible and approved chip at 200% with remote fonts blocked and a grayscale screenshot.
2. Compare computed styles and original mission capture with network fonts blocked. Read three unique text labels in the accessibility tree. Tab to each linked action and confirm focus remains visible without horizontal page scroll.
3. Compare the same four states in grayscale at 390 and 1280 widths with network fonts unavailable. Traverse controls with visible focus. Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Use the local fallback stack, reflow the chip and preserve its text label and accessible name.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/visual-verification/<revision>/D01-F01/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
