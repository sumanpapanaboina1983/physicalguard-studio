# PG-05.2 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-05.2`. Inspect `packages/assurance/src/AssumptionEditor.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Record three unsuccessful v1 attempts at RS-1. Add one linked v2 observation of opening under the same scenario. Assert the following independently. Display the three bounded observations without generalizing inability. Show v2 contradiction, scope, source frame and the review task.

## 2 · Implement the domain boundary

1. Capture claim statement, owner, scope, predicate version, assumptions, counterexample definition and supporting test IDs. Bound means all required metadata is present.
2. Evaluate each observation under its own context. Record unsuccessful v1 attempts as bounded historical evidence. For a candidate, a valid counterexample takes precedence over prior negative observations.
3. Version the claim and predicate independently. Keep observation links per configuration with their exact evaluation result. Historical rows remain immutable.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Display contradiction and open revalidation work against affected configurations. Never turn repeated failure to open a latch into proof of permanent inability. S06 · #assurance in js/views-trust.js V.assurance, V.impact, V.asm and V.asmEdit. Use the existing graph, list, versioned assumption form and node inspector. Open Assurance, select AS-04, switch between affected and all, then follow a linked test and return by keyboard.

Connect a test driver at `tests/drivers/PG-05.2.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Attach an eligible v2 latch counterexample to AS-04 and then remove the predicate version in a draft. Compare historic v1 status and candidate uncertainty.

## 4 · Close the failure path

Missing predicate version or scope prevents use as support. Failed attempts never prove inability. Exclude the assumption from sufficient support until a reviewed predicate and scope are available. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-05.2`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Check graph and list against the original test assertion and counterexample. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
