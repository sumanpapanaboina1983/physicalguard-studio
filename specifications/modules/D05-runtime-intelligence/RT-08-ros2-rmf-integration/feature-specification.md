# RT-08 · ROS 2 and Open-RMF integration · scope

## User and value

As the fleet operator, I need to verify the following outcome before moving on.

> A known recorded pose renders in the correct warehouse lane with recording provenance.

**FR-F048-01** — Read a scoped recorded ROS 2 or RMF sample offline, map coordinates, source clocks and IDs, document supported fields.

**BR-F048-01** — An unknown transform is quarantined. No hardware publishers or credentials are loaded.

## Walkthrough

1. Use a recorded pose at (1,2) m with a known map translation of (3,0) m and zero rotation. Remove the frame mapping.
2. First displays (4,2) with replay provenance. Second is quarantined. Inspect adapter configuration for zero publishers or control endpoints.
3. Replay recorded samples twice, remove the transform for one sample and inspect redraw, quarantine count and the absence of transport publishers.

Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated. Keep the work in its operator or engineering workflow. Do not add a navigation destination.

## Decision boundary

Apply the approved rigid transform to pose and heading. The test uses translation plus three metres on X with no rotation. Quarantined coordinates are masked test values and must never render. Capture recording digest, transform revision, topic and source timestamp. Use only local test material and no device credentials. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../RT-08-ros2-rmf-integration.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
