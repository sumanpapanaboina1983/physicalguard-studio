# D01-F01 · Design system · scope

## User and value

As the studio operator, I need to verify the following outcome before moving on.

> Held, eligible and approved remain distinct without color at 200% zoom.

**FR-F010-01** — Inventory current CSS custom properties, extract typography, spacing and status components, use a licensed local font or fallback.

**BR-F010-01** — A missing font must not hide labels or shift an action outside its panel.

## Walkthrough

1. Load a held, eligible and approved chip at 200% with remote fonts blocked and a grayscale screenshot.
2. Read three unique text labels in the accessibility tree. Tab to each linked action and confirm focus remains visible without horizontal page scroll.
3. Compare the same four states in grayscale at 390 and 1280 widths with network fonts unavailable. Traverse controls with visible focus.

A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Apply the same badge function to cards, table rows, graph legend and reviewer header. Reserve label space with the fallback font. Use tokens.css and the existing UI helpers. No persisted business mutation. Snapshot stable computed style and accessible label samples. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D01-F01-design-system.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
