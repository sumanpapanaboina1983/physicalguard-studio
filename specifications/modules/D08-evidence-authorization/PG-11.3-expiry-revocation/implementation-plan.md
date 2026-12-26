# PG-11.3 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-11.3`. Inspect `packages/authorization/src/ValidityResolver.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. Reproduce a lost CTRL-03 binding. Never infer current usability from an earlier approved flag alone.

Write a failing integration test before adding behavior. Use an injected clock at validUntil minus 1 ms, exactly validUntil and 1 ms later. Independently revoke an otherwise fresh record and restore CTRL-03. Assert the following independently. Only the first time is valid. Revocation stays effective across restoration. Loss of a required control must also block current use before expiry.

## 2 · Implement the domain boundary

1. Read historical issuance and current revocation, scope and control facts under trusted time. Assume matching site, policy, evidence and issue time zero only in this fixture.
2. Reject revoked records first, enforce the half-open validity interval and re-evaluate required bindings, proof expiry and policy status on every requested use.
3. Make revocation append-only and idempotent per request. Expire cached projections at the earliest relevant dependency boundary. Return unavailable if live facts cannot be checked.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Append explicit reasoned revocations and require fresh review after revocation. Restoring a missing control never undoes a revoke event. Preserve issuance history. S07 · #evidence → Passports and Challenge in js/views-trust.js. Preserve PG.passportJSON, frozen evidence and separate current standing. Keep site, loss and expiry distinct. Open the two historical records. Export the same issuance before and after a rerun and request use in Warehouse B.

Connect a test driver at `tests/drivers/PG-11.3.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Advance the exact clock through expiry, then remove CTRL-03 on another issued record. Revoke, restore the control and confirm historical bytes and current denial.

## 4 · Close the failure path

Restoring a control or changing filters cannot resurrect a revoked passport. Expose the current reason and the separate historical record. A revoked authorization requires a fresh decision. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-11.3`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Advance an independent test clock and compare historical record with use-time answers. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
