# PG-17.4 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-17.4`. Inspect `tests/visual and tests/accessibility` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. At 390×844 and 1280×800, navigate from guide to approval by keyboard. Repeat with reduced motion and no WebGL. Assert the following independently. Each visible result has text. Focus returns after cancel. Attach screenshots before and after. A hidden confirmation button fails despite a small pixel difference.

## 2 · Implement the domain boundary

1. Fix viewport, clock, seed, renderer, device scale and fonts. Capture the eight shipped states and the blocked, stopped, expired and benchmark mismatch states.
2. Use keyboard navigation and role queries to test focus order, cancellation, contrast, text alternatives and reduced motion. Inspect bounding rectangles for overlap or clipping.
3. Keep baseline IDs, candidate capture, diff and accessibility observations by browser and viewport. The matrix projects functional visual checks only.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Compare pixels only against a reviewed baseline for the same platform. Independent reviewer resolves intentional changes. Missing screenshots or manual sign-off leave the overall gate open. S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. Open the welcome screen in an isolated context. Use Explore and visit all six existing hashes. Re-enter with the guide and then reset.

Connect a test driver at `tests/drivers/PG-17.4.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Clip the confirmation button in a disposable sample style and hide the status label. A small diff percentage must not hide either failure.

## 4 · Close the failure path

Clipping the decision action or dropping text alternatives fails review even with small image difference. Keep the approved baseline, fix the obstruction and recapture the same cursor and viewport for independent review. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-17.4`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Review each viewport and keyboard video manually with baseline IDs. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
