# D01-F01 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D01-F01`. Inspect `apps/studio/css/tokens.css and apps/studio/js/ui.js with apps/bridge for new integrations` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Load a held, eligible and approved chip at 200% with remote fonts blocked and a grayscale screenshot. Assert the following independently. Read three unique text labels in the accessibility tree. Tab to each linked action and confirm focus remains visible without horizontal page scroll.

## 2 · Implement the domain boundary

1. Inventory current tokens and map decision state to semantic text and icon before applying colors. Keep v1 and v2 colors independent of approval status.
2. Apply the same badge function to cards, table rows, graph legend and reviewer header. Reserve label space with the fallback font.
3. Use tokens.css and the existing UI helpers. No persisted business mutation. Snapshot stable computed style and accessible label samples.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Give decorative glyphs no duplicate accessible name. At 200% zoom allow labels to wrap without hiding primary actions. S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. Open the welcome screen in an isolated context. Use Explore and visit all six existing hashes. Re-enter with the guide and then reset.

Connect a test driver at `tests/drivers/D01-F01.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Compare the same four states in grayscale at 390 and 1280 widths with network fonts unavailable. Traverse controls with visible focus.

## 4 · Close the failure path

A missing font must not hide labels or shift an action outside its panel. Use the local fallback stack, reflow the chip and preserve its text label and accessible name. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D01-F01`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare computed styles and original mission capture with network fonts blocked. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
