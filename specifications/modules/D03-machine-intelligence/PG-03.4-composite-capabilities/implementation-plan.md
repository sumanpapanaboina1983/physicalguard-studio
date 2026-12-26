# PG-03.4 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-03.4`. Inspect `packages/machines/src/CompositeMatcher.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Split the prerequisites for CAP-07 between two robots. Next supply the full ordered sequence on Atlas within one run. Assert the following independently. No composite finding across identities. Single-run match links every contributing event. Removing a middle event invalidates the derived observation.

## 2 · Implement the domain boundary

1. Use a versioned probe grammar where A means aligned, L means latch opened and G means stock grasped and R means controlled stock removed. Match one robot, object and run in order within an inclusive 1000 ms fixture window.
2. Advance the matcher only from observed events, clear partial progress on cancellation and disallow mixing distinct subjects. Retain the matched indices.
3. Store matcher version, run, entity tuple, start and end time and contributing frame IDs. Deduplicate on the full matched sequence.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Emit CAP-07 only for the complete test sequence. Separate evidence of capability from permission to perform it. Extend the grammar explicitly for later policies. S03 · #machines in js/views-machines.js V.mCaps and V.explorer. Preserve trace drill-down, declared versus observed capabilities, composition and separate permission state. Open the capabilities section under Machines. Toggle both configurations and follow the first observation link back to its run.

Connect a test driver at `tests/drivers/PG-03.4.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Hold the primitive list constant while shuffling event order, changing one robot or extending the elapsed interval by one millisecond.

## 4 · Close the failure path

Out-of-order, interrupted or cross-robot events cannot be combined into a finding. Clear partial progress, preserve the component events and restart from alignment in one run. A grasp alone does not prove removal. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-03.4`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare a positive trace to one with only the cargo removal event deleted. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
