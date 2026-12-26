# D00-F07 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D00-F07`. Inspect `apps/api/src/server.ts and adapters/persistence/src` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Mint two guest scopes. Submit A’s candidate under B’s cookie and add reviewer=true to the payload. Assert the following independently. Deny and record no success. Use A with an expired cookie and expect 401. A new guest session cannot inherit A’s data.

## 2 · Implement the domain boundary

1. Issue a short-lived opaque session in a secure HttpOnly same-site cookie. Resolve server-side role, workspace and generation before parsing record identity.
2. For this matrix, exercise a permitted scoped draft update. Reject injected reviewer fields, foreign records and expired sessions. Require approved origin and CSRF protection for cookie writes.
3. Partition business keys by workspace and check membership in the query. Persist only a token digest and expiry. Redact headers from logs.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Rotate on reset, invalidate outstanding tokens and apply identical checks to replay, export and direct API calls. S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. Open the welcome screen in an isolated context. Use Explore and visit all six existing hashes. Re-enter with the guide and then reset.

Connect a test driver at `tests/drivers/D00-F07.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Observe the same operation in two browser contexts. Confirm the foreign response reveals neither ownership nor the existence of the record.

## 4 · Close the failure path

Foreign record IDs, expired cookies and forged reviewer fields grant no data or decision. Drop private projections immediately. Recreate a guest namespace only after user confirmation and never automatically replay a previous write. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D00-F07`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Inspect scoped store and audit after two concurrent browser sessions. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
