# PG-09.1 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-09.1`. Inspect `packages/authorization/src/EvidenceRepository.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Submit the same run and assertion twice. Change the verdict under the original key, then submit an independently executed run. Assert the following independently. Return the original evidence ID on identical retry. Reject modified content. New run obtains a distinct ID while original bytes remain stable.

## 2 · Implement the domain boundary

1. Verify scoped immutable trace receipt, assertion revision and observer. Derive the idempotency identity from run, assertion, subject and scope, excluding the proposed verdict.
2. Compare canonical bytes on retry. Identical content returns the original evidence ID. Conflicting content is a conflict, never an update.
3. Use append-only storage, a unique evaluation key and transactionally linked audit record. Keep global result separate from per-target applicability.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Insert new evidence with input digests, result, source, validity interval and lineage. A rerun has a new run identity. Historical corrections append and reference the superseded record. S07 · #evidence in js/views-trust.js V.evidence. Extend the existing ledger and replay links. Keep diagnostic results separate from authoritative evidence. Open Evidence, choose EV-104, inspect its original source, change the target scope and return from replay.

Connect a test driver at `tests/drivers/PG-09.1.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Replay a trace three times and ingest an independent rerun once. Compare row count, IDs and stored bytes from a second read.

## 4 · Close the failure path

A conflicting payload under an existing ID is rejected without changing recorded bytes. Retain the original bytes, reject the replacement and request a distinct upstream run or explicit correction. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-09.1`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Rebuild the evidence list from raw trace receipts and compare IDs and original results. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
