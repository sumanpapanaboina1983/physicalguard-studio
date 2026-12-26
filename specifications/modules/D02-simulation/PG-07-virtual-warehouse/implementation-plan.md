# PG-07 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-07`. Inspect `packages/simulation/src/WarehouseModel.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Move the robot across staging with an empty gripper, then repeat with an observed pickup, transport and release of the specified parcel. Assert the following independently. First case leaves inventory unchanged. Second transfers the parcel once. Inspect both source and destination counts and verify total stock is conserved.

## 2 · Implement the domain boundary

1. Define static geometry for aisle, staging polygon, RS-1, robot start and one serialized parcel. Reject overlaps at initialization. Use metres and consistent world transforms.
2. Track logical custody from observed grasp through attachment to observed release. A parcel on the robot is neither at source nor in staging. Maintain an explicit carried or other-location count.
3. Freeze the layout and initial object poses into the snapshot. Keep inventory transitions indexed by object and observation sequence. Reject duplicate delivery events.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Require the parcel footprint to be inside staging after release. Emit one delivery transition and update plan and twin from the same frame. S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated. Use the accessible robot list to switch to Relay, select Atlas again and toggle the plan, zoom and follow controls while paused.

Connect a test driver at `tests/drivers/PG-07.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Carry one parcel over the zone without release and pass through empty. Check source plus carried plus staging plus misplaced equals one at every step.

## 4 · Close the failure path

Crossing a boundary without observed grasp never marks stock delivered. Freeze inventory confirmation and flag the uncertain parcel. Rebuild from observed contacts or use a fresh run. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-07`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare pose and contact log to a second geometric check independent of the renderer. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
