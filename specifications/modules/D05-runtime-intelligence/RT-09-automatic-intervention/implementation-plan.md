# RT-09 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- RT-09`. Inspect `packages/runtime/src/SimulatedPauseRule.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Enable a scoped simulated pause and deliver one authorized trigger twice. Change the requested action to return, then expire the pause policy. Assert the following independently. At most one virtual pause via RT-05. Return and expired requests have no send. Record separate rejection reasons and disable the rule on reset.

## 2 · Implement the domain boundary

1. Start disarmed. Require sandbox context, explicit operator enablement, unexpired scoped pre-approval and a matching deterministic trigger with fresh observations.
2. Allow only a virtual pause. Deduplicate per episode, invoke the governed gateway and record the exact policy revision. The AI has no arming capability.
3. Record arming receipt, trigger key and gateway result. Keep arm state local to the simulated workspace and clear on generation change.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Disarm on timeout, reset or policy change. No automatic resume, route change or hardware command. Recovery stays subject to fresh review. S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward.

Connect a test driver at `tests/drivers/RT-09.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Race two matching trigger events then expire authorization before the next episode. Require one simulated pause total and zero external calls.

## 4 · Close the failure path

Missing evidence, AI-only advice, expired authorization or return command cannot trigger automation. Disarm immediately, preserve the pending incident and require authorized operator review. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- RT-09`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Confirm zero external transports and no automatic recovery in negative cases. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
