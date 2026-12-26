# D01-F04 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D01-F04`. Inspect `apps/studio/js/views.js with apps/bridge for new integrations` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Select Atlas, then Relay. Deliver a delayed Atlas update after Relay becomes active. Remove the latest Relay pose. Assert the following independently. Map selection remains Relay. Inspector displays unavailable position and never copies Atlas values. Reconnecting Relay updates exactly its own marker.

## 2 · Implement the domain boundary

1. Resolve the selected physical identity and active configuration separately. Filter incoming poses by robot, stream epoch and revision before projection.
2. Refresh marker, planned route, legend and inspector in one update. Preserve the other machine’s mission and never infer a new robot from a configuration fork.
3. Store per-robot last frame and active selection within the workspace generation. Clear stale focus and cached trails on reset.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

On missing or stale telemetry expose last-seen time and unknown current position. Recenter only on explicit follow or selection. S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated. Use the accessible robot list to switch to Relay, select Atlas again and toggle the plan, zoom and follow controls while paused.

Connect a test driver at `tests/drivers/D01-F04.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Rapidly alternate Atlas and Relay during an update, then unplug the selected sample stream. Match inspector values against the two source sequences.

## 4 · Close the failure path

A missing sample displays unknown, never the previous robot value. Keep the current robot selected, clear the current pose and wait for its own fresh frame. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D01-F04`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Read selected pose and timestamp against a separate per-robot trace. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
