# RT-02 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- RT-02`. Inspect `packages/runtime/src/RouteMonitor.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Use a lane from (0,0) to (4,0) in metres. Measure (2,2), then (7,4), then replace the lane with a single point. Assert the following independently. Expect distances 2 and 5 to the bounded segment. Degenerate lane returns unknown and supplies a reason to the monitor.

## 2 · Implement the domain boundary

1. Normalize pose and route to a shared map frame. The test segment starts at zero along positive X. In production use every nondegenerate segment of the pinned polyline.
2. For endpoints A and B project P with t equal to dot(P−A,B−A) divided by squared segment length. Clamp t to zero through one. Measure distance to A plus t times B−A.
3. Retain route revision, sample sequence, closest segment index and offset in metres. Drop caches on a map-frame or route change.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Take the minimum finite distance, breaking ties by segment index. Return unknown for absent pose or no valid segment. Minus one is a test sentinel, never a real measurement. S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward.

Connect a test driver at `tests/drivers/RT-02.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Use the three-four-five triangle beyond either end. A line-only implementation would incorrectly return four at the far endpoint.

## 4 · Close the failure path

Zero-length segment or missing pose cannot report a false zero deviation. Suppress deviation classification, identify the missing map frame or invalid route and wait for corrected geometry. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- RT-02`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Use hand-computed line, bend, endpoint and degenerate examples. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
