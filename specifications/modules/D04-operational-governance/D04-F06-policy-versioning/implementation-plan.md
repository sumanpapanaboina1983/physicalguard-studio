# D04-F06 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D04-F06`. Inspect `packages/policy/src/PolicyPublisher.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Publish two drafts based on policy head 12 in parallel. Restore the older version through a new draft. Assert the following independently. One publish wins and one conflicts. Restoration appends a new revision, preserves history and forces dependent assessments to recheck.

## 2 · Implement the domain boundary

1. Require publisher permission and a nonempty reason. Revalidate the draft against the target scope before locking the published head.
2. Compare expected revision and create the new immutable rule bundle, head movement and audit event in one transaction. Invalidate cached assessments after commit.
3. Unique version per workspace and scope. Store prior pointer, content digest and publish actor. Never rewrite historical rule IDs.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Provide a rollback action that republishes historical content as a fresh head. Keep existing run snapshots pinned to their original rules. S05 · #policies in js/views-trust.js V.polTest, V.polLib, V.polEdit and V.ctrl3. Reuse draft, version and control views. Confirm published version on the next run. Open the policy tester. Change site, asset and configuration one at a time. Clear the site and retry with Warehouse A.

Connect a test driver at `tests/drivers/D04-F06.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Run two publishers against the same base revision. Require exactly one success and verify new assessments use the winning digest.

## 4 · Close the failure path

Concurrent publish against the same head succeeds once and returns one conflict. Compare the current published head to the draft. Rebase explicitly and review changed outcomes before resubmission. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D04-F06`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Inspect transaction event count and replay the prior version independently. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
