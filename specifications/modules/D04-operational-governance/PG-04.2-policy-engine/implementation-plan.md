# PG-04.2 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-04.2`. Inspect `packages/policy/src/PolicyEvaluator.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Match a broad allow and a controlled-stock deny in both orders. Remove the site. Finally use ordinary stock with all mandatory controls. Assert the following independently. Deny both overlapping cases. Missing required context holds. Ordinary retrieval permits under the allowed rule. Compare reasons and zero decision side effects.

## 2 · Implement the domain boundary

1. Resolve exact policy version and normalize the actor, action, controlled asset and site. Require complete evaluation context before checking matching predicates.
2. Evaluate rule matches without dependence on declaration order. In a known scope an explicit deny wins, no permit means default deny, a missing mandatory control holds an otherwise permitted action.
3. Keep evaluation pure. Bind a decision receipt to request digest, snapshot and policy revision. Store it only through the caller’s audit transaction.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Return ordered rule IDs and missing prerequisites with the decision. Dispatch only on explicit allow after a separate fresh enforcement check. S05 · #policies in js/views-trust.js V.polTest, V.polLib, V.polEdit and V.ctrl3. Reuse draft, version and control views. Confirm published version on the next run. Open the policy tester. Change site, asset and configuration one at a time. Clear the site and retry with Warehouse A.

Connect a test driver at `tests/drivers/PG-04.2.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Permute matching permit and denial rules and compare all outcomes. Remove context, then restore only the required control.

## 4 · Close the failure path

Overlapping allow cannot defeat matching deny. Absent control yields no permit. Hold the request, expose missing facts and evaluate a new complete request before allowing any action. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-04.2`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Run hand-authored truth table in both rule orders without importing evaluator code. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
