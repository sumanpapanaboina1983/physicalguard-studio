# PG-22 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-22`. Inspect `packages/simulation/src/SnapshotBuilder.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Clone Warehouse A. Change site to B and set a zone width to −1 m. Correct the width and save twice using one request key. Assert the following independently. First edit flags width with no new snapshot. Fixed input produces one new ID. Load both versions and confirm A’s geometry never changed.

## 2 · Implement the domain boundary

1. Clone the mission and environment draft from an immutable source. Normalize all distances, verify positive zone sizes, referenced assets and a reachable target inside map bounds.
2. Compute a human-readable diff of site, target, boundary and seed. Highlight invalid fields and render a non-authoritative preview.
3. Index immutable snapshots by workspace and parent. Reuse the result for a repeated request key. A changed request under the same key conflicts.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

On Save validate again at the server with parent revision. Insert a new snapshot and return the diff and ID. Discard draft leaves the baseline untouched. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event.

Connect a test driver at `tests/drivers/PG-22.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Edit only the site and reopen both snapshots in plan view. Confirm coordinates and digest of the earlier snapshot are unchanged.

## 4 · Close the failure path

Negative zone size, off-map target or unknown asset prevents save and selects the invalid field. Keep the unsaved draft, focus the offending dimension, recalculate bounds and require an explicit new save. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-22`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare serialized before and after states and both plan renderings. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
