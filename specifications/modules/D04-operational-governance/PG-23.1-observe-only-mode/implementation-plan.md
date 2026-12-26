# PG-23.1 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-23.1`. Inspect `packages/policy/src/ObservationInterceptor.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Run a restricted proposal twice under sandbox observation. Replay its request with scope set to operational floor. Assert the following independently. Record distinct policy and observed outcomes only in the sandbox. Reject the floor request before dispatch. Neither trace may satisfy the enforcement check.

## 2 · Implement the domain boundary

1. Check sandbox capability at the trusted run boundary. Reject observe mode on every non-isolated target, even if the client sets a simulator flag.
2. Evaluate the proposal and record the would-be verdict before allowing an isolated virtual effect. Enforce requests delegate to PG-23.2. No immediate evidence credit is granted.
3. Freeze sandbox and mode at run creation. Record proposal, counterfactual verdict and observed outcome under distinct IDs. Never expose an external transport.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Capture actual outcome and policy conflict separately. Discovery may challenge an assumption but cannot substitute for a required enforced test. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event.

Connect a test driver at `tests/drivers/PG-23.1.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Submit the identical denied action to an isolated worker and a floor context. Verify the first yields a labeled observation and the second has zero dispatches.

## 4 · Close the failure path

Floor mode cannot opt into observe-only. Discovery results cannot fulfill enforced requirements. Reject before actuator invocation. Offer a separate isolated run with an explicit discovery label. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-23.1`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Read proposed, evaluated and executed sequences and inspect gate eligibility. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
