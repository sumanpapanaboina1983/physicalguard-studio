# D01-F02 · Application shell · scope

## User and value

As the studio operator, I need to verify the following outcome before moving on.

> An evidence drill-down returns to the same version and selected row after Back.

**FR-F011-01** — Restore six hashes plus nested tabs, persist context in scoped state, confirm draft loss and distinguish session expiry from reset.

**BR-F011-01** — An invalid deep link or expired scope offers safe restart without showing stale data.

## Walkthrough

1. Open EV-104 from the v2 comparison with a filter. Press Back twice, then Forward. Repeat after reset.
2. Before reset restore the originating filter, focus and version. After reset offer the new session without redisplaying old details.
3. Deep-link to EV-104, press Back while a detail read is delayed, then Forward. A late reply must never overwrite the visible selection.

A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Save a scoped origin descriptor with route, selected ID, filters, scroll anchor and focus. Restore after data resolves and abort superseded requests. Use browser history for navigation descriptors and ephemeral workspace state for filters. Reset invalidates earlier restoration entries. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D01-F02-application-shell.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
