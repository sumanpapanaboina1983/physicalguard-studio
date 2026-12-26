# PG-06.4 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-06.4`. Inspect `packages/assurance/src/ApplicabilityChecker.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Use identical camera fingerprints at expiry minus 1 ms and at expiry. Repeat with missing fingerprint and a valid earlier timestamp. Assert the following independently. Only the first is applicable. Provide independent expiry and identity reasons and keep the original passed result visible in all three cases.

## 2 · Implement the domain boundary

1. Require a complete dependency fingerprint and declared applicability dimensions. Compare environment, components, action, policy, controls, evaluator and observation method against the target.
2. Ignore a difference only where a reviewed dependency declaration proves irrelevance. Treat unspecified dimensions as unknown. Check issuedAt inclusive and validUntil exclusive.
3. Persist applicability projections under evidence ID and exact target revision with a maximum validity time. Re-evaluate after scope change or expiry.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Return per-dimension explanations and an aggregate result. In the matrix issuedAt is zero. Applicability alone cannot raise the trust level of an observation. S07 · #evidence in js/views-trust.js V.evidence. Extend the existing ledger and replay links. Keep diagnostic results separate from authoritative evidence. Open Evidence, choose EV-104, inspect its original source, change the target scope and return from replay.

Connect a test driver at `tests/drivers/PG-06.4.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Change a controller irrelevant to the camera test and then change the camera itself. Compare both answers to a manually enumerated dependency set.

## 4 · Close the failure path

At validUntil or on a missing fingerprint the check fails closed even if the original test passed. Reject reuse, expose the missing dependency and revalidate from a complete observation. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-06.4`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Hand-label a cross-product of same, changed, missing and expired dimensions. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
