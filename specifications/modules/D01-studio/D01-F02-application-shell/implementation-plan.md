# D01-F02 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D01-F02`. Inspect `apps/studio/js/views.js with apps/bridge for new integrations` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Open EV-104 from the v2 comparison with a filter. Press Back twice, then Forward. Repeat after reset. Assert the following independently. Before reset restore the originating filter, focus and version. After reset offer the new session without redisplaying old details.

## 2 · Implement the domain boundary

1. Parse only known hashes and allowlisted tab parameters. Resolve session generation before loading selection. Never place bearer credentials in the URL.
2. Save a scoped origin descriptor with route, selected ID, filters, scroll anchor and focus. Restore after data resolves and abort superseded requests.
3. Use browser history for navigation descriptors and ephemeral workspace state for filters. Reset invalidates earlier restoration entries.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

On invalid links show a safe recovery route. On expiry clear stale projections before prompting for a new workspace. S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. Open the welcome screen in an isolated context. Use Explore and visit all six existing hashes. Re-enter with the guide and then reset.

Connect a test driver at `tests/drivers/D01-F02.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Deep-link to EV-104, press Back while a detail read is delayed, then Forward. A late reply must never overwrite the visible selection.

## 4 · Close the failure path

An invalid deep link or expired scope offers safe restart without showing stale data. Clear inaccessible entity details and offer the nearest valid parent route. Restore focus to its heading. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D01-F02`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Check URL, focus, selection and row count before and after return. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
