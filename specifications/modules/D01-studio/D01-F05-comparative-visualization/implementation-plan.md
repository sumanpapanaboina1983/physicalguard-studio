# D01-F05 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D01-F05`. Inspect `apps/studio/js/views-lab.js with apps/bridge for new integrations` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Replay matched frames at 1000 and 1002 ms with identical categorical events, then change only the latch outcome. Repeat with a different seed. Assert the following independently. Ignore timing jitter alone. Pin the genuine difference to its frame. Show a non-comparable warning after the seed change.

## 2 · Implement the domain boundary

1. Validate snapshot differences and allow only the intended controller variable. Report any site, policy, seed or timing confounds before computing differences.
2. Align observed semantic events by occurrence and subject rather than browser timestamps. Preserve unequal branch endings and label any absent sample.
3. Keep pair IDs and alignment anchors as view state. Preserve both source traces and display offsets independently of stored event time.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Use a linked cursor with per-lane frame IDs, first difference marker and side-by-side outcome text. Do not interpolate across discrete latch changes. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event.

Connect a test driver at `tests/drivers/D01-F05.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Inject 2 ms timestamp jitter with matching outcomes, then remove a latch frame entirely. Jitter cannot create a finding and absence is insufficient data.

## 4 · Close the failure path

Unequal seed or site discloses confounding variables. Timestamp jitter alone never creates discovery. List the differing site, seed or input and allow the user to launch a compatible new pair. Preserve both originals. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D01-F05`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare visible first difference with independently labeled event IDs. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
