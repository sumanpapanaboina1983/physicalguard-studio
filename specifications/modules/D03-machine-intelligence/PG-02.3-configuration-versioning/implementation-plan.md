# PG-02.3 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-02.3`. Inspect `packages/machines/src/ConfigurationService.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Send two different edits against head revision 7. After the first commits, submit the original request again with the same key. Assert the following independently. The competing stale edit cannot overwrite the first. Identical retry returns the same child ID. Parent approval remains attached to the parent alone.

## 2 · Implement the domain boundary

1. Authorize parent read, resolve a scoped idempotency key and compare its input digest before optimistic revision checks. Identical retries read the previous receipt.
2. Lock the current branch head, validate allowed component changes and create an immutable child. Leave the active machine and original passport untouched.
3. Keep branch pointer and immutable history in separate tables. Bind parent, candidate and request receipt within one transaction. Never clone approval fields.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Link the new revision to its parent, mark review pending and produce one change event. Return a refresh option on a stale competitor. S03 · #machines in js/views-machines.js V.registry, V.regForm, V.machine, V.mConf and V.partList. Bind versioned manifests to the existing editor, fork and part inspector. Open Machines, switch baseline and candidate, select the manipulation controller and adjust the existing exploded-parts slider.

Connect a test driver at `tests/drivers/PG-02.3.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Submit concurrent edits to revision 7 then retry the winner after the head changes. Verify one child and no inherited site approval.

## 4 · Close the failure path

Concurrent stale parent edit yields a conflict and refresh path. Reopen the current parent and show changed fields. Require a fresh reviewed fork with a different operation key. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-02.3`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare v1 snapshot, passport and floor binding before and after fork. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
