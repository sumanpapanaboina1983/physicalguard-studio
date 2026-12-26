# D01-F01 · error and recovery

**Proposed diagnostic** — `FONT_UNAVAILABLE`

Observed progression — semantic state → token lookup → visible badge.

## Failure to reproduce first

A missing font must not hide labels or shift an action outside its panel. 

Compare the same four states in grayscale at 390 and 1280 widths with network fonts unavailable. Traverse controls with visible focus. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently.

## Recovery sequence

1. Identify which part of the operation completed. Use tokens.css and the existing UI helpers. No persisted business mutation. Snapshot stable computed style and accessible label samples.
2. Use the local fallback stack, reflow the chip and preserve its text label and accessible name.
3. Retry from a verified context. Read three unique text labels in the accessibility tree. Tab to each linked action and confirm focus remains visible without horizontal page scroll.
4. Compare computed styles and original mission capture with network fonts blocked. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
