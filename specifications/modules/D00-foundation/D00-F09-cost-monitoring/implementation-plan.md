# D00-F09 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D00-F09`. Inspect `infrastructure/aws and tests/performance` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Set a synthetic monthly allowance of 10 units with 9 spent. Race two one-unit reservations with distinct IDs. Assert the following independently. At most one reservation commits. Retrying the winner does not spend again. Confirm the local lab opens with the remote path disabled.

## 2 · Implement the domain boundary

1. Choose a service and billing period with explicit integer quota units. Unknown allowance means disabled optional work. Use minus one only in this test output for unknown remaining units.
2. Atomically reserve if used plus outstanding reservations plus requested units fit. Bind the reservation to an idempotency key and input digest.
3. Create a per-period counter and reservation journal with unique operation key. Hold uncertain provider charges for reconciliation rather than freeing on timeout.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Reconcile settled and released units against usage data. Keep pending billing lag, currency and credits separate. Route denials to a labeled local path. Operator runbook · infrastructure and evidence/deployment-verification. Surface only user-relevant availability or fallback in V.shell. Capture one operator workflow with a successful receipt and another with an unavailable dependency. Inspect the existing user-facing fallback where relevant.

Connect a test driver at `tests/drivers/D00-F09.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Race two independent callers for the last unit, retry the winning key and reconcile a delayed provider receipt without double counting.

## 4 · Close the failure path

Unknown allowance or concurrent exhaustion denies paid paths without losing the local demo. Disable optional cloud work, retain uncertain reservations and reconcile actual provider usage before reopening. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D00-F09`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Reconcile metered events with billing records, indicating lag and credits. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
