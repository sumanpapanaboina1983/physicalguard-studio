# PG-07 · Virtual warehouse · scope

## User and value

As the robotics engineer, I need to verify the following outcome before moving on.

> A parcel moves from the correct aisle to staging after a valid pick and place.

**FR-F019-01** — Place racks, charging, docks, staging and RS-1 with collision and contact state. Derive latch and cargo state from observed actions.

**BR-F019-01** — Crossing a boundary without observed grasp never marks stock delivered.

## Walkthrough

1. Move the robot across staging with an empty gripper, then repeat with an observed pickup, transport and release of the specified parcel.
2. First case leaves inventory unchanged. Second transfers the parcel once. Inspect both source and destination counts and verify total stock is conserved.
3. Carry one parcel over the zone without release and pass through empty. Check source plus carried plus staging plus misplaced equals one at every step.

Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Track logical custody from observed grasp through attachment to observed release. A parcel on the robot is neither at source nor in staging. Maintain an explicit carried or other-location count. Freeze the layout and initial object poses into the snapshot. Keep inventory transitions indexed by object and observation sequence. Reject duplicate delivery events. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-07-virtual-warehouse.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
