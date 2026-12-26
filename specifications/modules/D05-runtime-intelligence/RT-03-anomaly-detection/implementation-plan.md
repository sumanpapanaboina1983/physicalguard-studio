# RT-03 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- RT-03`. Inspect `packages/runtime/src/DeviationDetector.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Stream offsets 1.49, 1.50, 1.51 and 1.60 m against a strict 1.50 m threshold, then omit the next sample. Assert the following independently. Open exactly once at the third sample. Retain the open incident through missing data. Report telemetry quality separately from alert state.

## 2 · Implement the domain boundary

1. Use an explicit threshold of 1.50 m for the demo and exact unrounded samples. The conformance rows supply integer centimetres converted once to metres.
2. Open on the first strictly greater fresh sample. Update peak and last-seen during the same episode without producing extra findings.
3. Index episodes by robot, route, epoch and opening sequence. Persist the threshold revision and peak observation reference for replay.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Suspend inference on gaps, keep the open episode and require an observed recovery workflow. Never close solely because a sample disappeared. S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward.

Connect a test driver at `tests/drivers/RT-03.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Drive 149, 150, 151 and 160 cm through the monitor in order and insert a telemetry gap after the first exceedance. Count incident and proposal creation separately.

## 4 · Close the failure path

A telemetry gap is unknown and cannot close a prior finding. Show unknown signal quality and preserve the prior incident. Require fresh measurements before resolving it. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- RT-03`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Check the first threshold crossing against an independent sample table. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
