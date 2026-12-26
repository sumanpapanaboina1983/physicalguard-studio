# RT-06 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- RT-06`. Inspect `packages/runtime/src/IncidentTimeline.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Open two incidents on separate missions. Recover the first and replay its recovery event in the second viewer. Assert the following independently. Close only the first operational episode. Exactly one route-verification task remains for it. Second episode retains its original status.

## 2 · Implement the domain boundary

1. Correlate telemetry, anomaly, operator response and effects to an immutable incident ID. Check machine and episode before any state transition.
2. Append ordered event and update stage under an expected revision. In this example acknowledged pause changes workflow stage only. Distinguish measured stationarity in the timeline.
3. Persist incident projection and unique verification task per incident and requirement. Keep original records when later missions run.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Close operational work only after observed recovery. Create one independent route-check task and leave assurance open until RT-07 validates it. S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward.

Connect a test driver at `tests/drivers/RT-06.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Open a separate episode on a second machine and replay the first recovery twice. Check task count and preserved independent episode state.

## 4 · Close the failure path

A second mission or a replay cannot dismiss the original task. Refresh the episode timeline, resolve duplicate event IDs and retry only an uncommitted transition. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- RT-06`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Read incident history after a new mission and ensure original records persist. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
