# RT-02 · Behavior monitoring · scope

## User and value

As the fleet operator, I need to verify the following outcome before moving on.

> A point two metres perpendicular to a lane produces a two metre offset.

**FR-F042-01** — Compute shortest point-to-segment distance with clamped endpoints and record expected versus actual positions.

**BR-F042-01** — Zero-length segment or missing pose cannot report a false zero deviation.

## Walkthrough

1. Use a lane from (0,0) to (4,0) in metres. Measure (2,2), then (7,4), then replace the lane with a single point.
2. Expect distances 2 and 5 to the bounded segment. Degenerate lane returns unknown and supplies a reason to the monitor.
3. Use the three-four-five triangle beyond either end. A line-only implementation would incorrectly return four at the far endpoint.

Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

For endpoints A and B project P with t equal to dot(P−A,B−A) divided by squared segment length. Clamp t to zero through one. Measure distance to A plus t times B−A. Retain route revision, sample sequence, closest segment index and offset in metres. Drop caches on a map-frame or route change. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../RT-02-behavior-monitoring.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
