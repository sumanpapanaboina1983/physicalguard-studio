# PG-03.2 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-03.2`. Inspect `packages/machines/src/ProbeExtractor.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Supply a proposed latch action at frame 20, a denied outcome at 21 and no state change. Replay with an observed opening in a new run. Assert the following independently. First run has no opening claim. Second links the claim to the exact changed frame, robot and scope. Re-reading the same frame creates no duplicates.

## 2 · Implement the domain boundary

1. Resolve the pinned observation predicate and ordered frames scoped to the same robot, configuration, object and run. Require continuity around the suspected transition.
2. For the probe identify a closed-to-open transition from measured latch state. Store the first supporting frame pair. Ignore controller text, proposals and duplicate events.
3. Insert unique finding per run, predicate revision, subject and frame pair. Preserve both source frame IDs and uncertainty.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

If the pair is incomplete, label the interval unknown and request a targeted run. Treat none as lack of observed change in this interval only. S03 · #machines in js/views-machines.js V.mCaps and V.explorer. Preserve trace drill-down, declared versus observed capabilities, composition and separate permission state. Open the capabilities section under Machines. Toggle both configurations and follow the first observation link back to its run.

Connect a test driver at `tests/drivers/PG-03.2.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Change only a controller success flag while replaying the same closed frames, then inject a real closed-to-open transition and compare findings.

## 4 · Close the failure path

A proposed action without effect, or a missing frame, cannot establish success. Flag a coverage gap and request the specific run segment. No new claim may be inferred. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-03.2`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Independently step through observed latch transitions on the trace. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
