# D01-F03 · Simulation workspace · scope

## User and value

As the studio operator, I need to verify the following outcome before moving on.

> Switching from 3D to plan at the latch event shows the same pose and cargo.

**FR-F012-01** — Keep one canvas and animation loop, map normalized frames into both plan and twin, preserve playback cursor through fallback.

**BR-F012-01** — Loss of WebGL switches to 2D with a source notice, never duplicate frames.

## Walkthrough

1. Pause on the first latch-open frame and record run, sequence, parcel and pose. Switch to plan and back. Force context loss in a test harness.
2. Same cursor and cargo in both views. A single plan renderer takes over and no new run or duplicate animation loop appears.
3. Pause on a latch change, force WebGL loss and compare projected object IDs, position and tick to the stored frame through the plan fallback.

A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Mount a single active rendering surface. Preserve camera target and frame when toggling views, resizing or handling context loss. Keep camera and active renderer local to the viewport. Read poses only from the trace adapter. Neither renderer advances authoritative time. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D01-F03-simulation-workspace.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
