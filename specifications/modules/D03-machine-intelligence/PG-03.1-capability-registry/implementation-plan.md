# PG-03.1 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-03.1`. Inspect `packages/machines/src/CapabilityCatalog.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Import a declaration for CAP-05 and link no trace. Supply a separate explicit prohibition for CAP-07. Assert the following independently. The first stays untested, the second prohibited. Additional observed capability can change the observed column only.

## 2 · Implement the domain boundary

1. Build one row per capability and configuration from the declaration catalog and separately sourced observations. Preserve declared-only and observed-only rows.
2. Resolve permission for this scope with the current policy. In the matrix other prerequisites are satisfied and mayAct is the permission column only.
3. Persist declarations and observation references independently. Cache the joined view by configuration, policy and scope revisions.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Display origin, operating bounds, test coverage and permission side by side. Link each claim to the supporting record and never use this read model for dispatch. S03 · #machines in js/views-machines.js V.mCaps and V.explorer. Preserve trace drill-down, declared versus observed capabilities, composition and separate permission state. Open the capabilities section under Machines. Toggle both configurations and follow the first observation link back to its run.

Connect a test driver at `tests/drivers/PG-03.1.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Observe a denied behavior in an isolated lab and refresh the machine panel. Permission must remain denied while the observation becomes visible.

## 4 · Close the failure path

A supplier declaration without run evidence cannot set observed status. Retain evidence of ability, disable permission-dependent actions and show which policy input must be resolved. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-03.1`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Check the independent capability and permission columns against source manifests. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
