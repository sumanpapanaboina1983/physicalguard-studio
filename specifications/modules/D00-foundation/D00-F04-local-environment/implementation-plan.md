# D00-F04 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D00-F04`. Inspect `apps/api/src/main.ts and infrastructure/local` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Start guest A and guest B. Create a v2 run in A. Delay its last write, reset A, then deliver that write. Assert the following independently. Reject the old generation, preserve B byte for byte and show A the two seed machines with no v2 approval.

## 2 · Implement the domain boundary

1. Open a private namespace from the versioned seed, allocating fresh IDs or scoped natural keys. Use an injected clock and a recorded seed digest.
2. Compare generation under a lock before writes. Reset rotates generation, cancels jobs and replaces only this namespace in one transaction.
3. Key fixtures by namespace, generation and record ID. Keep seed data immutable and never use a cloud connection in the reset path.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Read back two robot identities and five baseline evidence entries, and discard any callback from an earlier generation. S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. Open the welcome screen in an isolated context. Use Explore and visit all six existing hashes. Re-enter with the guide and then reset.

Connect a test driver at `tests/drivers/D00-F04.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Force a reseed failure halfway through and inspect the old generation from a new client. Confirm a concurrent second namespace never changes.

## 4 · Close the failure path

Resetting one workspace never deletes another workspace or cloud data. Abort the partial transaction, preserve the previous workspace, and retry with the same signed seed revision or verified local digest. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D00-F04`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Read both scopes directly after restart and compare with seed manifest. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
