# D01-F03 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D01-F03`. Inspect `apps/studio/js/views.js with apps/bridge for new integrations` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Pause on the first latch-open frame and record run, sequence, parcel and pose. Switch to plan and back. Force context loss in a test harness. Assert the following independently. Same cursor and cargo in both views. A single plan renderer takes over and no new run or duplicate animation loop appears.

## 2 · Implement the domain boundary

1. Subscribe once to a read-only frame cursor. Convert metres and heading into renderer coordinates in one shared transformation with a fixed map origin.
2. Mount a single active rendering surface. Preserve camera target and frame when toggling views, resizing or handling context loss.
3. Keep camera and active renderer local to the viewport. Read poses only from the trace adapter. Neither renderer advances authoritative time.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Publish time, cargo and event in adjacent text. Dispose animation callbacks and scene resources before replacing a renderer. S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated. Use the accessible robot list to switch to Relay, select Atlas again and toggle the plan, zoom and follow controls while paused.

Connect a test driver at `tests/drivers/D01-F03.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Pause on a latch change, force WebGL loss and compare projected object IDs, position and tick to the stored frame through the plan fallback.

## 4 · Close the failure path

Loss of WebGL switches to 2D with a source notice, never duplicate frames. Unmount the old renderer and draw the same accepted frame in plan view. Restore the twin only after an explicit retry. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D01-F03`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare visible coordinates with the pinned trace on both renderers. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
