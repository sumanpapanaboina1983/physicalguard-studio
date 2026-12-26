# D01-F04 · Fleet map inspector · scope

## User and value

As the studio operator, I need to verify the following outcome before moving on.

> Selecting Relay changes route and inspector without changing Atlas mission or counting v2 twice.

**FR-F013-01** — Connect accessible robot list and map selection, heading, paths, follow, zoom, filter and timeline focus.

**BR-F013-01** — A missing sample displays unknown, never the previous robot value.

## Walkthrough

1. Select Atlas, then Relay. Deliver a delayed Atlas update after Relay becomes active. Remove the latest Relay pose.
2. Map selection remains Relay. Inspector displays unavailable position and never copies Atlas values. Reconnecting Relay updates exactly its own marker.
3. Rapidly alternate Atlas and Relay during an update, then unplug the selected sample stream. Match inspector values against the two source sequences.

A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Refresh marker, planned route, legend and inspector in one update. Preserve the other machine’s mission and never infer a new robot from a configuration fork. Store per-robot last frame and active selection within the workspace generation. Clear stale focus and cached trails on reset. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D01-F04-fleet-map-inspector.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
