# PG-24 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-24`. Inspect `packages/simulation/src/TraceRecorder.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. Stop replay at the recorded cutoff. Never send older stopped data to PG.evaluate to recreate a successful result.

Write a failing integration test before adding behavior. Cut an M-001 recording before delivery. Seek beyond its final frame five times, then return to frame zero. Assert the following independently. Clamp to the cutoff. Show inconclusive in the timeline and result strip. Assert zero execution calls and unchanged evidence count throughout.

## 2 · Implement the domain boundary

1. Validate run identity, ordered sequence and monotonic time on append. Finalize with immutable terminal status, last accepted frame and recording version.
2. Seek by binary search to the greatest observed index at or before the bounded cursor. Clamp future seeks. Only a complete terminal frame can display a completed evaluation, read from its stored result.
3. Key chunks by workspace, run and sequence range. Preserve original bytes and digest. Reject conflicting duplicate frames and all appends past finalization.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Read stored event and pose tracks into both renderers. Never invoke PG.recordRun or execute the controller in replay. A truncated trace is inconclusive. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event.

Connect a test driver at `tests/drivers/PG-24.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Run the existing interrupted replay regression. Seek repeatedly past the stop and inspect controller spy, evidence count and latest displayed event.

## 4 · Close the failure path

Replay of stopped M-001 ends at cutoff and stays inconclusive without creating new evidence. Display the last contiguous point and an inconclusive outcome. Do not fill missing frames with scripted motion. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-24`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Read stored terminal sequence, count controller calls during replay and compare evidence counts. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
