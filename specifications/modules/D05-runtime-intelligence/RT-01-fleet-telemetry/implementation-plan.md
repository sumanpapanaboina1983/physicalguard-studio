# RT-01 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- RT-01`. Inspect `packages/runtime/src/TelemetryReducer.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Deliver Atlas samples 10, 12, 11, 12 with interleaved Relay sample 3. Reconnect with a new stream epoch. Assert the following independently. Latest Atlas stays 12 before reconnection. Gap requires reconciliation. Relay remains 3. Require a fresh snapshot before trusting the new epoch.

## 2 · Implement the domain boundary

1. Validate finite pose, speed, units, timestamps and machine mapping. Maintain a high-water mark per workspace, machine, mission and stream epoch.
2. Ignore old packets, deduplicate repeats and flag sequence gaps. A newer gap pose is display-only until reconciliation. Freeze old data as stale on epoch change.
3. Keep a bounded recent-sample buffer and per-stream checkpoints. Do not write every animation frame to cloud storage.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

On reconnect obtain a trusted snapshot then rebase the local cursor. Throttle display updates independently of observation ingest. S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated. Use the accessible robot list to switch to Relay, select Atlas again and toggle the plan, zoom and follow controls while paused.

Connect a test driver at `tests/drivers/RT-01.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Shuffle two robot streams with duplicate packets, a missing index and a fresh epoch. Compare active marker sequence to the per-stream reference.

## 4 · Close the failure path

Out-of-order or stale packets cannot rewind current state. Reconnect obtains a fresh snapshot. Label the last reading stale, request a full authorized state and bind a fresh stream cursor. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- RT-01`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare reduced positions with per-robot source streams including duplicates. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
