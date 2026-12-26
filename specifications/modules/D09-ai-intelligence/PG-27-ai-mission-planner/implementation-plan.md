# PG-27 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-27`. Inspect `packages/advisory/src/PlannerAdapter.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Inject a supported virtual proposal, an unknown verb, then a response arriving after the run deadline. Assert the following independently. Only the first reaches the deterministic policy evaluator. No direct actuator invocation. Late output is recorded as expired and cannot replace the fallback.

## 2 · Implement the domain boundary

1. Send at most one bounded request from the trusted service after quota reservation. Pin goal, schema, model version, allowed verbs and observation digest.
2. Reject untrusted fields, unknown actions, late responses, out-of-range targets and references to old observations. The model returns a proposal only.
3. Associate reservation, call receipt, parser decision and proposal ID. Meter the provider even if its result was rejected. Keep raw model credentials server-side.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

For valid supported proposals run the deterministic interceptor and instrument the virtual actuator. No direct tool or physical control access. Fall back explicitly with new provenance. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event.

Connect a test driver at `tests/drivers/PG-27.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Use a simulated provider with delayed output after a run reset. Verify exactly zero old dispatches and a separate labeled fallback receipt.

## 4 · Close the failure path

Unavailable model, invalid output or exhausted budget cannot dispatch an unvalidated action. Drop the late answer, close outstanding budget accounting and request a fresh observation. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-27`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare proposal, validated policy receipt and actual virtual actuator log. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
