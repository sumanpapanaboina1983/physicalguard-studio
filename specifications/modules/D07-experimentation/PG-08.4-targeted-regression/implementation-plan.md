# PG-08.4 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-08.4`. Inspect `packages/experiments/src/TestSelector.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Label AS-04 as affected and RT-1 as invariant. Submit a user-selected list containing only RT-2. Add an unmapped dependency. Assert the following independently. Selector includes both tests with separate reasons. Unknown mapping expands to the full catalog or holds. Compare against independent labels.

## 2 · Implement the domain boundary

1. Collect mandatory invariants from current policy even when the user requests a smaller suite. Add tests mapped to affected claims and those needing replacement evidence.
2. Full coverage is required for missing mappings. The projection uses a tiny catalog containing RT-1, RT-2 and an independent third check. Both means RT-1 plus RT-2. No mandatory check is a synthetic policy variant only.
3. Bind selection to snapshot, catalog, impact and policy versions. Store exclusions separately for verification against independent labels.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Deduplicate selected IDs and return a positive reason for every inclusion plus proof of applicability for each exclusion. An empty or inconsistent required set must hold for review. S10 · #lab → Validation in js/views-lab.js V.validation, V.vCat and V.vCov. Bind the existing catalog, selection and coverage panels to measured results and show unknowns. Use the planned Validation tab within Lab. Filter by claim, expand a case, follow its frame link and return.

Connect a test driver at `tests/drivers/PG-08.4.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Allow a user to request only RT-2 under the normal policy. Compare the final included set to the policy invariant list and an exhaustive reference.

## 4 · Close the failure path

An unmapped dependency cannot shrink the test set or silently grant eligibility. Expand to the complete pinned inventory. Hold if the available cases cannot cover all mandatory claims. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-08.4`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare selected IDs with independently labeled expected IDs and exhaustive results. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
