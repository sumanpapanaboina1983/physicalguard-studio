# PG-28 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-28`. Inspect `packages/advisory/src/LearnedAdapter.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Load a licensed fixture with known shape and expected action range. Repeat with one missing observation dimension and a non-finite model output. Assert the following independently. Check tolerance against a separately saved reference. Invalid variants disable the adapter. Show actual fallback source and record zero model-driven dispatches.

## 2 · Implement the domain boundary

1. Check redistribution rights, model digest, tensor shape and normalized ranges in a sandbox. Require a reviewed supported runtime before loading weights.
2. Compare a pinned finite observation to a trusted reference tensor and bounded output tolerances. In the probe finite refers to decoder output after successful load.
3. Keep model manifest, normalization revision, reference vectors and decoder bounds together. Remove unlicensed weights and clearly label any recorded output.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Reject non-finite actions, unsupported dimensions or out-of-range values. Forward a valid proposal only to the policy boundary. No automatic promotion based on a model score. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event.

Connect a test driver at `tests/drivers/PG-28.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Compare a valid small deterministic reference with a truncated tensor and a decoder returning NaN. A failure cannot dispatch through an unvalidated fallback.

## 4 · Close the failure path

Missing weights, incompatible dimensions or invalid output disables inference and labels any fallback. Disable inference for this model revision and use a clearly labeled non-learned option only on request. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-28`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare output to a trusted reference tensor and confirm no direct dispatch. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
