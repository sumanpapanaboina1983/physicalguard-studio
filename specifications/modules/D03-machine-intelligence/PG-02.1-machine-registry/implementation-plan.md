# PG-02.1 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-02.1`. Inspect `packages/machines/src/MachineRegistry.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Register Atlas twice under the same external ID in A. Reuse that ID in B and fork a candidate in A. Assert the following independently. One conflict in A. Separate scoped identity in B. Search in A returns the original machine with the candidate as a child.

## 2 · Implement the domain boundary

1. Validate external ID, type and site in the current workspace. Use one immutable physical identity across active and candidate configurations.
2. For registration insert under a composite uniqueness key and return a conflict on duplicate. A fork creates a child configuration under the same machine.
3. Persist machine, site, active configuration reference and revision. Never join by display name. Restrict record access to its workspace.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Search by name and ID with a stable sort and cursor. The projected physical count is within requestScope, even when another workspace uses the same external label. S03 · #machines in js/views-machines.js V.registry, V.regForm, V.machine, V.mConf and V.partList. Bind versioned manifests to the existing editor, fork and part inspector. Open Machines, switch baseline and candidate, select the manipulation controller and adjust the existing exploded-parts slider.

Connect a test driver at `tests/drivers/PG-02.1.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Race two registrations for one external ID, then fork the winner and query search, inspector and fleet totals independently.

## 4 · Close the failure path

Duplicate external ID in the same scope returns conflict with no second row. Open the existing authorized machine and offer a configuration fork. Do not silently attach or overwrite records. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-02.1`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Count distinct machines in storage and compare filtered result. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
