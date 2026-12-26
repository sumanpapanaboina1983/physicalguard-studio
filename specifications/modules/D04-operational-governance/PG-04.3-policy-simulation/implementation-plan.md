# PG-04.3 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-04.3`. Inspect `packages/policy/src/DecisionPreview.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Test one candidate in test scope and floor scope. Toggle a hypothetical authorization on and off. Reload actual controls. Assert the following independently. Show the different matching predicates. Compare stored versions, passport count and control bindings before and after. No mutation is allowed.

## 2 · Implement the domain boundary

1. Clone the exact published or draft rules into an isolated evaluation context. For this fixture grant is a hypothetical independent controlled-stock permit with no conflicting absolute deny.
2. Apply the same policy evaluator and project both matched and unmatched conditions. In observation mode show what enforcement would have denied.
3. Cache preview results only inside the active form, invalidating on input change. Persistent writes in the matrix count changes to governance records.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Reset the hypothetical grant on scope change. Watermark results as preview. Never call publish, command, release or control binding operations. S05 · #policies in js/views-trust.js V.polTest, V.polLib, V.polEdit and V.ctrl3. Reuse draft, version and control views. Confirm published version on the next run. Open the policy tester. Change site, asset and configuration one at a time. Clear the site and retry with Warehouse A.

Connect a test driver at `tests/drivers/PG-04.3.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Change the hypothetical grant in Lab, switch to floor then inspect CTRL-03 and current decision fingerprint from another session.

## 4 · Close the failure path

Testing a hypothetical distinct authorization never binds a real control or issues approval. Reload the base version and clear hypothetical grants before showing an updated trace. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-04.3`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare decision trace to stored rule version and count mutations before and after. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
