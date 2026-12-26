# PG-11.2 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-11.2`. Inspect `packages/authorization/src/PassportExporter.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. Reproduce the changed evidence IDs after a rerun. Capture an as-issued snapshot exactly once.

Write a failing integration test before adding behavior. Issue the v2 passport using evidence set E. Capture canonical export. Repeat RT-1 with a new evidence ID and export the original passport again. Assert the following independently. Canonical record and E remain unchanged. Current applicability is separate. Warehouse B denial preserves the earlier A authorization history.

## 2 · Implement the domain boundary

1. Resolve the immutable issuance snapshot, preserving exact machine, configuration, site A in this fixture, restrictions, reviewer, timestamps and evidence versions.
2. Serialize historical fields deterministically. Use the single evidence ID in the matrix as a representative member of the immutable list. Never join to latest outcomes while exporting.
3. Store canonical serialized body and digest with issuance. Authorize each export and remove secrets from the model before issuance. Include simulationOnly in all formats.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Render current scope match and effective validity in a separate panel. Warehouse B requires its own assessment and cannot change historical A bytes. S07 · #evidence → Passports and Challenge in js/views-trust.js. Preserve PG.passportJSON, frozen evidence and separate current standing. Keep site, loss and expiry distinct. Open the two historical records. Export the same issuance before and after a rerun and request use in Warehouse B.

Connect a test driver at `tests/drivers/PG-11.2.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Export approved v2, rerun RT-1 with a different evidence ID and compare original and later export bytes. Confirm use-time status is computed independently.

## 4 · Close the failure path

Attempted use at Warehouse B is denied while the original Warehouse A record stays visible. Block the export if original references cannot be verified. Do not substitute newer evidence. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-11.2`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare original and later as-issued JSON bytes, then query both site scopes. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
