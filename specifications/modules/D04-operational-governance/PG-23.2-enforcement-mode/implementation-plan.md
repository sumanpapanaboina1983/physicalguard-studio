# PG-23.2 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-23.2`. Inspect `packages/policy/src/EnforcementBoundary.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Intercept the restricted proposal with CTRL-03 active. Remove the control between planning and dispatch on a second run. Then execute an allowed parcel case. Assert the following independently. Zero latch dispatches in both negative runs. Held on stale context. Exactly one independently observed ordinary delivery for the allowed case.

## 2 · Implement the domain boundary

1. Load a proposal with expected control and policy heads. Resolve authorization at the virtual actuator boundary, independent of any earlier UI decision.
2. Recheck context revision and consume the unique proposal key atomically. Dispatch once only on current allow. Preserve denial reasons with zero movement.
3. Use a scoped outbox with a unique proposal key and compare-and-set consumption. The simulated receiver must also deduplicate IDs.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

On uncertain transport outcome retain a pending receipt for reconciliation. Never blindly resend. Validate command outcome from observations in a later step. S05 · #policies in js/views-trust.js V.polTest, V.polLib, V.polEdit and V.ctrl3. Reuse draft, version and control views. Confirm published version on the next run. Open the policy tester. Change site, asset and configuration one at a time. Clear the site and retry with Warehouse A.

Connect a test driver at `tests/drivers/PG-23.2.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Remove CTRL-03 between proposal and commit. Count actuator calls and observed stock movement, then run an ordinary allowed delivery as the control.

## 4 · Close the failure path

Duplicate ID, missing context or control removed between plan and execute creates no further dispatch. Do not issue the old command. Resolve bindings and require a new proposal with a fresh observation. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-23.2`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare independent actuator spy count with proposals and post-step state. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
