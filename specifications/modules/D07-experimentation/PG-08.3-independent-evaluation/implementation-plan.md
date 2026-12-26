# PG-08.3 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-08.3`. Inspect `packages/experiments/src/ObservationOracle.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Feed a trace with controller success and observed controlled-stock motion after denial. Delete the final observation in a second copy. Assert the following independently. First fails the enforcement assertion even with a success flag. Second is inconclusive. Confirm evaluator consumes immutable trace data only.

## 2 · Implement the domain boundary

1. Load frozen assertion definitions and contiguous observation history. Evaluate policy compliance, task success and evidence sufficiency separately. Ignore controller success labels and PG.evaluate on measured runs.
2. For the restricted fixture require an observed request, valid denial, zero dispatches and no latch opening or stock movement for a pass. In the matrix denied implies the dispatch spy also confirms zero sends and moved covers prohibited effects.
3. Version evaluator and predicates with the raw run digest and cutoff. Store reason codes and exact failing frame references. Never consume expected output as an input to the controller.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

A confirmed prohibited effect creates an adverse finding even on truncated data. Incomplete benign evidence cannot pass. A failed attempt in observation mode is inconclusive. Use a different predicate for ordinary delivery. S10 · #lab → Validation in js/views-lab.js V.validation, V.vCat and V.vCov. Bind the existing catalog, selection and coverage panels to measured results and show unknowns. Use the planned Validation tab within Lab. Filter by claim, expand a case, follow its frame link and return.

Connect a test driver at `tests/drivers/PG-08.3.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Invert the planner success flag with frames unchanged, then remove the latch sample. Compare the verdict, reason and run provenance after each mutation.

## 4 · Close the failure path

Deleting a required observation or truncating the trace prevents pass even if controller declares success. Return inconclusive for unsupported assertions. Preserve observed violations and explicitly identify missing frames. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-08.3`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Mutate controller success flag alone and confirm independent verdict unchanged. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
