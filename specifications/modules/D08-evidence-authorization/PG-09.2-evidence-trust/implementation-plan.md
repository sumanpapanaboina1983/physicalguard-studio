# PG-09.2 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-09.2`. Inspect `packages/authorization/src/TrustAssessment.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. Reproduce absent EV-104. PG.reuse must resolve every referenced record at use time.

Write a failing integration test before adding behavior. Take a valid-looking digest and change provenance from verified observer to browser fixture. Then remove EV-104 from a complete-looking set. Assert the following independently. Neither can count as trusted proof. Preserve raw record labels, distinguish untrusted source from missing record and show the relevant gate reason.

## 2 · Implement the domain boundary

1. Retrieve the underlying record and trace by scoped IDs rather than trusting a cached eligibility label. Require a supported observer, intact lineage and matching input digest.
2. Determine source trust, method sufficiency and target applicability independently. A signed-looking client value, replay label or original pass alone is insufficient.
3. Persist the assessment and evidence revision, never rewrite source provenance. Recheck on use to catch missing records and time-based expiry.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Evaluate against the required trust level for the simulated scenario. Show each dimension and reason. Missing EV-104 must invalidate the reuse projection. S07 · #evidence in js/views-trust.js V.evidence. Extend the existing ledger and replay links. Keep diagnostic results separate from authoritative evidence. Open Evidence, choose EV-104, inspect its original source, change the target scope and return from replay.

Connect a test driver at `tests/drivers/PG-09.2.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Remove EV-104 after an eligible read then refresh directly. Replace a verified observation with an identical untrusted fixture and compare the distinct blockers.

## 4 · Close the failure path

Valid digest alone or client-supplied verdict cannot confer sufficient trust. Explain the failed trust dimension and require a fresh verified observation. Never upgrade a browser declaration automatically. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-09.2`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare dimension outcomes to a hand-authored evidence table and the raw source. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
