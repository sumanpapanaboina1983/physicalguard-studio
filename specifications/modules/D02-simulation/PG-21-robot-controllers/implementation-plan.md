# PG-21 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-21`. Inspect `packages/simulation/src/ControllerRegistry.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Start both versions one step before RS-1 under the same seed. Record proposals before enforcement, then invalidate the last sensor timestamp. Assert the following independently. Expose differing controller behavior without changing policy. An invalid sensor input must yield a diagnostic without a simulated action.

## 2 · Implement the domain boundary

1. Normalize sensed object, gripper, pose and phase for a registered controller version. Resolve seed and observation freshness before invoking the controller.
2. Use bounded test controllers with different approach strategies. In this fixture reach is arm-only and coordinate combines base alignment with reach. Neither emits a final success label.
3. Pin controller version, parameters and random stream per run. Keep pending intents separate from actual actuation and observation history.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Validate proposal and limits, attach an observation reference, then let the policy interceptor decide. Reject unsupported verbs without calling an actuator. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event.

Connect a test driver at `tests/drivers/PG-21.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Swap v1 and v2 under the same world snapshot. Match proposed motions to the controller contract, then deny both in a fake interceptor and require zero sends.

## 4 · Close the failure path

Unsupported actions or stale observation produce no execution and a reason. Discard the intent and request a current frame. Never extrapolate a command from stale position. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-21`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare proposals to declared action schema without reading final controller success. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
