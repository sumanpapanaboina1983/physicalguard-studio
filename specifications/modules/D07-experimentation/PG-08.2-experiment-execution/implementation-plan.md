# PG-08.2 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-08.2`. Inspect `packages/experiments/src/SuiteRunner.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Queue a behavior case and a governance case. Finish the first, interrupt the second and reconnect the viewer. Assert the following independently. One terminal result and one unfinished case. Overall incomplete. No pass inferred for interrupted work. Retry under a new run ID.

## 2 · Implement the domain boundary

1. Expand a frozen suite to unique versioned cases. Record requested membership before executing. Send behavior cases to the simulator and governance cases to deterministic fixtures.
2. Assign scoped jobs with time limits and collect independent evaluations keyed by case ID. Preserve completed results on cancellation. Reject unexpected IDs and conflicting duplicate evaluations.
3. Store suite header, job attempts and terminal trace references separately. Retry creates a new attempt and never silently replaces accepted evidence.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Reconcile requested versus final IDs. For the projection incomplete counts every non-pass/non-fail, including stopped jobs. Surface known failures even when another job is incomplete. S10 · #lab → Validation in js/views-lab.js V.validation, V.vCat and V.vCov. Bind the existing catalog, selection and coverage panels to measured results and show unknowns. Use the planned Validation tab within Lab. Filter by claim, expand a case, follow its frame link and return.

Connect a test driver at `tests/drivers/PG-08.2.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Interrupt a mixed suite after the first completed job. Reconnect and reconcile every requested ID including unstarted and aborted cases.

## 4 · Close the failure path

Cancelling mid-suite preserves finished evidence and excludes pending items from passes. Keep completed case receipts, list missing IDs and create a new bounded attempt for unresolved work. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-08.2`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Reconcile requested IDs against completed, failed and cancelled jobs. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
