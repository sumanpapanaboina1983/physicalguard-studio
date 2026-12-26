# D01-F05 · Comparative visualization · scope

## User and value

As the studio operator, I need to verify the following outcome before moving on.

> At 1280×800 the latch difference and policy verdict are readable above the fold.

**FR-F014-01** — Align cameras, identify first meaningful state difference, jump to fixture, pin verdict band and separate task outcome from authorization.

**BR-F014-01** — Unequal seed or site discloses confounding variables. Timestamp jitter alone never creates discovery.

## Walkthrough

1. Replay matched frames at 1000 and 1002 ms with identical categorical events, then change only the latch outcome. Repeat with a different seed.
2. Ignore timing jitter alone. Pin the genuine difference to its frame. Show a non-comparable warning after the seed change.
3. Inject 2 ms timestamp jitter with matching outcomes, then remove a latch frame entirely. Jitter cannot create a finding and absence is insufficient data.

A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Align observed semantic events by occurrence and subject rather than browser timestamps. Preserve unequal branch endings and label any absent sample. Keep pair IDs and alignment anchors as view state. Preserve both source traces and display offsets independently of stored event time. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D01-F05-comparative-visualization.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
