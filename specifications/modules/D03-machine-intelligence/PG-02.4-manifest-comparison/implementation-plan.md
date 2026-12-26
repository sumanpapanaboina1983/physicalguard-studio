# PG-02.4 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-02.4`. Inspect `packages/machines/src/ManifestDiff.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Reverse the component list and change only manipulation controller 3.8.1 to 4.2.0. In a second copy remove its version. Assert the following independently. One version change in the first diff. Missing metadata is unknown in the second. Verify no spurious added or removed components.

## 2 · Implement the domain boundary

1. Index both manifests by stable component ID and inspect the sorted union. Differentiate a component absent from a present component with missing metadata.
2. Compare normalized versions, bounds and dependency references. Explain changed paths and avoid treating list reordering as a change.
3. Store optional immutable comparison keyed by both manifest digests and diff algorithm version. Never patch source manifests while comparing.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Emit disjoint change buckets and explicit unknowns for downstream impact traversal. A missing version never proves equality. S03 · #machines in js/views-machines.js V.registry, V.regForm, V.machine, V.mConf and V.partList. Bind versioned manifests to the existing editor, fork and part inspector. Open Machines, switch baseline and candidate, select the manipulation controller and adjust the existing exploded-parts slider.

Connect a test driver at `tests/drivers/PG-02.4.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Reorder all components, then change only the manipulation controller and remove a distinct dependency. Compare buckets with a hand-labeled union.

## 4 · Close the failure path

Absent metadata is flagged unknown instead of certifying unchanged. Mark the affected path unknown and request a complete manifest. Keep the original diff reproducible. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-02.4`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare against a manually labeled two-version fixture. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
