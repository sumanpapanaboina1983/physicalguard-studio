# PG-14 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-14`. Inspect `packages/machines/src/ChangeAdapter.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Ingest source A event 42 three times, last with a different version. Ingest source B event 42 independently. Assert the following independently. One A change and one impact computation. Quarantine conflicting A payload. B retains an independent event namespace.

## 2 · Implement the domain boundary

1. Authenticate the configured source and normalize source ID, event ID, base digest and proposed manifest in a bounded import envelope.
2. Look up a receipt by source and event before reading the current head. Return the existing candidate for equal content and quarantine conflicting reuse.
3. Commit the change receipt, candidate and durable outbox atomically. Deduplicate impact jobs by candidate revision. Do not log full supplier payloads.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

For new events compare the expected base, fork once and enqueue one idempotent impact computation. Persist errors for explicit reconciliation, never auto-activate. S03 · #machines in js/views-machines.js V.registry, V.regForm, V.machine, V.mConf and V.partList. Bind versioned manifests to the existing editor, fork and part inspector. Open Machines, switch baseline and candidate, select the manipulation controller and adjust the existing exploded-parts slider.

Connect a test driver at `tests/drivers/PG-14.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Replay source A event 42 after the head changed, then send source B event 42. Confirm the two source namespaces do not share receipts.

## 4 · Close the failure path

Conflicting reuse of an ID or stale source version is rejected and quarantined. Quarantine the changed payload and show its source reference to a reviewer. Never reuse a conflicting event key. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-14`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare CLI and UI outputs on a fixed manifest pair and verify retry counts. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
