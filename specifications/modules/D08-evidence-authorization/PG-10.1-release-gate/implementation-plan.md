# PG-10.1 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-10.1`. Inspect `packages/authorization/src/ReleaseGate.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Prepare a complete scoped set with RT-1, RT-2, required reuse and CTRL-03. Remove each prerequisite independently and repeat the assessment. Assert the following independently. Complete case returns eligible without issuing a passport. All single omissions hold with matching reason. Reordering records does not change verdict.

## 2 · Implement the domain boundary

1. Resolve policy and assumptions server-side, union invariants and affected checks and require a valid proof for every dependency. The fixture treats other checks as fully satisfied.
2. Accumulate every blocker in deterministic order. The matrix shows the first reason. Include predicates, controls, rule and graph versions, exact evidence IDs and expiry in a canonical assessment fingerprint.
3. Persist a scoped assessment snapshot and immutable input list. Never read eligibility from a client flag. Resolve clock and authorization from trusted services.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Return held or eligible with reasons and next checks. Never write an approval here. Recompute inside the review transaction and reject any changed basis. S07 · #evidence in js/views-trust.js V.evidence and js/views.js V.dlgApprove. Recheck stale scope server-side on #approveOk. Preserve #ack and rejection. Open Evidence, review restrictions and acknowledge. Change the basis in a peer session before confirming and reopen the review.

Connect a test driver at `tests/drivers/PG-10.1.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Remove each requirement in isolation then two together and compare with a cold independent recomputation. A complete suite must still hold if a required assumption is missing.

## 4 · Close the failure path

Missing reused record, expired proof, stale policy, unknown requirement or unbound control forces hold. List each unmet obligation with its source. Recompute against a fresh snapshot after remediation. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-10.1`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Independently remove each prerequisite and compare cold and incremental gate decisions. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
