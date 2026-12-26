# PG-08.1 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-08.1`. Inspect `packages/experiments/src/ScenarioCatalog.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Publish two versions of a controlled-access scenario, both referencing AS-04. Query the older pinned version then try adding it a second time. Assert the following independently. The historical query remains stable. Reject the duplicate. Current catalog lists the intended active version and all mandatory assumptions.

## 2 · Implement the domain boundary

1. Parse stable scenario ID, revision, cohort, inputs, covered claims, expected predicates, timeout and fixture references. Validate existence and supported predicate versions.
2. Partition the starter catalog into 16 behavior and 20 governance cases. Assign actual claim and assertion links before using the starter descriptions for execution.
3. Index by catalog version, scenario ID and revision. Keep expected predicates under independent review and separate from controller labels.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Publish one immutable catalog revision plus an inverted claim index. Validate mandatory coverage before pointer movement, keeping previous suites resolvable. S10 · #lab → Validation in js/views-lab.js V.validation, V.vCat and V.vCov. Bind the existing catalog, selection and coverage panels to measured results and show unknowns. Use the planned Validation tab within Lab. Filter by claim, expand a case, follow its frame link and return.

Connect a test driver at `tests/drivers/PG-08.1.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Query AS-04, attempt an unsupported duplicate and open an older revision. Verify the prior expected outcomes did not change.

## 4 · Close the failure path

Duplicate scenario revision or missing required claim rejects catalog activation. Keep the active catalog unchanged and require a unique version for revised scenario content. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-08.1`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare exported IDs with the reviewed scenario inventory and identify uncovered claims. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
