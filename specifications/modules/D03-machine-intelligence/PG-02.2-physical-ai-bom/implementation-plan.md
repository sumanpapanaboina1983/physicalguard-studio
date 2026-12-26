# PG-02.2 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-02.2`. Inspect `packages/machines/src/ManifestCodec.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Serialize a two-component manifest, permute component order and import. Then give component B a dependency on nonexistent C. Assert the following independently. Order-independent digest is stable. Dangling reference identifies B and C. Last valid manifest and active pointer remain unchanged.

## 2 · Implement the domain boundary

1. Validate manifest structure, schema major, unique component IDs and versioned dependencies. Preserve supplier data and declared origin, marking unavailable provenance explicitly.
2. Check that every dependency resolves. Sort unordered components by stable ID, normalize object keys and preserve ordered operations. Calculate a versioned canonical digest.
3. Retain original bytes privately, normalized form and digest separately. Use uniqueness per workspace, manifest revision and component ID. Reject partial imports.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Write the manifest and relationship rows atomically and show changes in the exploded component view. Export schema plus source digest for revalidation. S03 · #machines in js/views-machines.js V.registry, V.regForm, V.machine, V.mConf and V.partList. Bind versioned manifests to the existing editor, fork and part inspector. Open Machines, switch baseline and candidate, select the manipulation controller and adjust the existing exploded-parts slider.

Connect a test driver at `tests/drivers/PG-02.2.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Round-trip two manifests with reversed keys and equivalent components. Change only one version and require the digest to change.

## 4 · Close the failure path

Duplicate component, unknown major version or dangling reference fails without modifying the active manifest. Report the owning and referenced component IDs. Correct the source and stage a complete reimport. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-02.2`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Independently validate the exported object and compare canonical components. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
