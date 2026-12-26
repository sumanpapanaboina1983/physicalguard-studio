# PG-11.1 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-11.1`. Inspect `packages/authorization/src/ReviewTransaction.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Two tabs open the same eligible fingerprint. Change a control before confirming tab A. Refresh tab B and reject with a reason. Assert the following independently. A receives stale conflict. B can reject only against a fresh reviewable state. Neither path produces an approved passport. Repeat valid approval with one key to test idempotency.

## 2 · Implement the domain boundary

1. Resolve authenticated reviewer and scoped assessment. Require an explicit acknowledgment on approval and a reason on rejection. Valid input is assumed in the matrix.
2. Lock the assessment and affected heads in stable order. Recompute eligibility using the authoritative clock and compare the current fingerprint under the same transaction.
3. Unique decision per reviewed fingerprint and request key. Separate cancellation from rejection. Roll back writes on any audit or issuance failure.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Commit one decision, approval-only immutable issuance snapshot and audit atomically. A rejection is a decision without a passport. A matching retry reads the existing receipt. S07 · #evidence in js/views-trust.js V.evidence and js/views.js V.dlgApprove. Recheck stale scope server-side on #approveOk. Preserve #ack and rejection. Open Evidence, review restrictions and acknowledge. Change the basis in a peer session before confirming and reopen the review.

Connect a test driver at `tests/drivers/PG-11.1.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Pause at confirmation, change the policy from a second connection and resume. Check zero approvals, refresh the review and force a concurrent double-click.

## 4 · Close the failure path

Change a dependency between opening and confirming. Reject the stale fingerprint without issuing a decision. Clear the acknowledgment, return a conflict and show the changed prerequisites before another decision. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-11.1`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Race two writes on separate connections and independently count committed decisions. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
