# PG-17.4 · Visual accessibility · scope

## User and value

As the independent reviewer, I need to verify the following outcome before moving on.

> All key actions remain reachable at 390 and 1280 widths with readable result labels.

**FR-F079-01** — Exercise keyboard and reduced motion, deterministic plan and 3D captures, compare against owner-reviewed references, log contrast and responsive defects.

**BR-F079-01** — Clipping the decision action or dropping text alternatives fails review even with small image difference.

## Walkthrough

1. At 390×844 and 1280×800, navigate from guide to approval by keyboard. Repeat with reduced motion and no WebGL.
2. Each visible result has text. Focus returns after cancel. Attach screenshots before and after. A hidden confirmation button fails despite a small pixel difference.
3. Clip the confirmation button in a disposable sample style and hide the status label. A small diff percentage must not hide either failure.

A guessed value, test fixture or empty job cannot be evidence of a successful release. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Use keyboard navigation and role queries to test focus order, cancellation, contrast, text alternatives and reduced motion. Inspect bounding rectangles for overlap or clipping. Keep baseline IDs, candidate capture, diff and accessibility observations by browser and viewport. The matrix projects functional visual checks only. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-17.4-visual-accessibility.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
