# PG-06.2 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-06.2`. Inspect `packages/assurance/src/DispositionIndex.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Scope EV-101 to controller and EV-104 to camera. Change only controller, then remove EV-104 from the repository. Assert the following independently. EV-101 is stale for v2. Camera is reusable only before removal. Historical ledger facts do not change. Missing proof blocks dependent reuse.

## 2 · Implement the domain boundary

1. Load actual evidence records by immutable ID and current target. Missing records never inherit reuse from an existing candidate or summary flag.
2. Evaluate impact and applicability for the target. Mark affected evidence stale, reject incompatible items and allow reuse only with explicit compatibility and sufficient trust.
3. Key projections by target fingerprint and evidence ID. Recompute on removal, expiry and policy changes without rewriting historical evidence.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Emit reasoned per-target dispositions and collect required replacements. A stale candidate projection leaves the old decision and original test outcome unchanged. S07 · #evidence in js/views-trust.js V.evidence. Extend the existing ledger and replay links. Keep diagnostic results separate from authoritative evidence. Open Evidence, choose EV-104, inspect its original source, change the target scope and return from replay.

Connect a test driver at `tests/drivers/PG-06.2.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Delete EV-104 after the reuse index is built. Reload both gate and ledger to confirm missing proof is visible and approval cannot continue.

## 4 · Close the failure path

Missing EV-104 cannot be marked reusable based on an existing fork. Clear reuse for this target and request a replacement. Preserve the earlier historic assessment. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-06.2`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare original evidence bytes and per-candidate reason lists after changes. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
