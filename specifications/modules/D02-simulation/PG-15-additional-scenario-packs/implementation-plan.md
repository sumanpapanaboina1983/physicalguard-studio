# PG-15 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-15`. Inspect `packages/simulation/src/PackLoader.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Use a pack with names colliding with the base scenario, first without rights metadata and then with namespaced IDs and permission records. Assert the following independently. Reject incomplete pack atomically. Activate the repaired version in its own namespace. Remove it and compare base registry digests.

## 2 · Implement the domain boundary

1. Parse the pack manifest as data. Require supported schema, asset digests, license records and bounded sizes. Refuse executable content and unresolved paths.
2. Stage a namespaced scenario index, capability assumptions and expected observations. Verify references and avoid ID collisions with the base catalog.
3. Keep versioned assets and license receipts separate from enabled-pack state. Roll activation back to the prior pointer on failed smoke checks.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Activate through a single catalog pointer update. Preserve in-flight pinned runs when a newer pack activates or is removed. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event.

Connect a test driver at `tests/drivers/PG-15.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Activate a pack under a namespace, start a pinned experiment, disable the pack and verify base fixtures and old run replay remain available.

## 4 · Close the failure path

Missing asset rights or incompatible schema rejects the pack before activation. Delete the temporary namespace, list missing rights or assets and leave the previous pack pointer in force. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-15`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Run the original warehouse golden case before and after pack import. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
