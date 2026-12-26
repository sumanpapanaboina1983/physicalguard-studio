# D00-F03 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D00-F03`. Inspect `package.json and tools/boundaries.mjs` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Record the digest of js/twin.js. Change one comment locally. Run bootstrap twice in a disposable checkout. Assert the following independently. Neither pass replaces the comment. Compare counts of shell nodes and scripts against the original, then launch without AWS environment variables.

## 2 · Implement the domain boundary

1. Read the project root, Node major, route inventory and preserved asset digests. Require at least Node 24 for this kit.
2. Prepare only missing workspace metadata in a temporary directory. Validate the welcome page and imports before atomic installation. Count metadata installs as writes.
3. Track a baseline tree digest and six route names in the bootstrap report. Restore only this invocation’s newly created metadata on failure.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Reuse an intact tree, report local edits for manual merge, and retain vendor notices. Never rerun a frontend generator over Studio. S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. Open the welcome screen in an isolated context. Use Explore and visit all six existing hashes. Re-enter with the guide and then reset.

Connect a test driver at `tests/drivers/D00-F03.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Start from paths containing spaces. Compare the original and edited working tree after a second initialization and exercise both welcome actions.

## 4 · Close the failure path

A second initialization must leave edited source intact. Keep local modifications and show conflicting paths. Regenerate metadata in a disposable copy and merge only reviewed differences. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D00-F03`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Diff vendor bytes and count six original routes on clean clone. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
