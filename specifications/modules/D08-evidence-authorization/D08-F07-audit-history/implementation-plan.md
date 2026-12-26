# D08-F07 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D08-F07`. Inspect `packages/authorization/src/AuditJournal.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Commit a candidate, roll back a review and retry its successful replacement twice. Reload via a two-row audit cursor. Assert the following independently. Chronological records reconstruct the committed changes once. No success for rollback. Page union equals the scoped full history without gaps.

## 2 · Implement the domain boundary

1. Derive actor, request, context, redacted subject, correlation ID and trusted event time inside the transaction that modifies the subject.
2. Allocate a workspace-local sequence under a transaction lock. Rollback leaves no success event. Treat a repeated committed request as the same event and keep denied attempts in a separate diagnostic stream.
3. Use unique workspace plus sequence and operation keys. Disallow updates to committed facts and avoid recording raw prompts or authorization tokens.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Paginate by immutable sequence with a fixed high-water mark. Deep-link to the exact scoped version. Emit sanitized audit exports only to authorized readers. S11 · #evidence → Activity in js/views-trust.js V.evidence. Keep existing filters, links and chronology. Replace fixture entries with scoped server records incrementally. In Evidence open the planned Activity tab, page through records and return from an entity deep link.

Connect a test driver at `tests/drivers/D08-F07.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Force an audit write failure, retry after rollback, then page the journal while a second commit occurs. Check no missing or duplicated original records.

## 4 · Close the failure path

Rolled-back operation has no success event. Retry or replay cannot duplicate a decision. Roll back the associated business mutation, preserve the request key and retry through the complete transaction. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D08-F07`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Reconcile committed entity changes and audit sequence on separate reads. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
