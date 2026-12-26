# PG-24 · Simulation trace replay · scope

## User and value

As the robotics engineer, I need to verify the following outcome before moving on.

> Scrub to just before and after latch opening and obtain corresponding state in both renderers.

**FR-F023-01** — Persist ordered events, terminal cutoff and immutable observed frames, index for seek and restore exact run without invoking controller.

**BR-F023-01** — Replay of stopped M-001 ends at cutoff and stays inconclusive without creating new evidence.

## Walkthrough

1. Cut an M-001 recording before delivery. Seek beyond its final frame five times, then return to frame zero.
2. Clamp to the cutoff. Show inconclusive in the timeline and result strip. Assert zero execution calls and unchanged evidence count throughout.
3. Run the existing interrupted replay regression. Seek repeatedly past the stop and inspect controller spy, evidence count and latest displayed event.

Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Seek by binary search to the greatest observed index at or before the bounded cursor. Clamp future seeks. Only a complete terminal frame can display a completed evaluation, read from its stored result. Key chunks by workspace, run and sequence range. Preserve original bytes and digest. Reject conflicting duplicate frames and all appends past finalization. Stop replay at the recorded cutoff. Never send older stopped data to PG.evaluate to recreate a successful result.

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-24-simulation-trace-replay.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
