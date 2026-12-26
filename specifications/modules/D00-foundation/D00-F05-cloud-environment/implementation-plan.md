# D00-F05 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D00-F05`. Inspect `infrastructure/aws and tools/build.mjs` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Load the exact preview in two fresh browser contexts. Put a unique marker in A. Read from B and then reload A. Assert the following independently. B sees no marker. A recovers its value through the trusted API. Record the build ID, response codes and cleanup. A static page alone fails this check.

## 2 · Implement the domain boundary

1. Read authorized target, profile, deployment root and cost plan. Abort before provisioning on an unconfirmed allowance. Generate a reviewed preview change using the Amplify skill.
2. Deploy only with existing authorization. Verify revision stamp, signed-out access, application asset MIME types and a scoped create/read through two isolated clients.
3. Record preview revision, region, plan, migration and rollback reference privately. Run the seed migration twice against disposable data before promoting.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Disable authoritative paths if private transactions are unavailable. Restore the previous known-good revision on regressions and repeat the health test. S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. Open the welcome screen in an isolated context. Use Explore and visit all six existing hashes. Re-enter with the guide and then reset.

Connect a test driver at `tests/drivers/D00-F05.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Simulate the four probe failures with a local transport. For HC04 and HC05 independently verify the real public URL and backend isolation while signed out.

## 4 · Close the failure path

A host without trusted transaction support blocks authorization rollout even when static hosting works. Disable writes, verify the server boundary and restore a known build before checking reachability again. A static shell may still run as a demo. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D00-F05`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Reopen from another network and compare returned build ID with deployment logs. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
