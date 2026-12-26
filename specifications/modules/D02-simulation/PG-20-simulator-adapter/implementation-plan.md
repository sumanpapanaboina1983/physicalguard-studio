# PG-20 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-20`. Inspect `packages/simulation/src/index.ts, adapters/simulation/src/index.ts and apps/bridge/worker.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Use seed 17, 20 ms steps and 100 ticks. Run once headless and once with rendering throttled. Then block the worker asset. Assert the following independently. Compare 2 seconds of simulated progression against recorded adapter tolerance. Require the same ordered events, explicit degraded source on failure and no active worker after disposal.

## 2 · Implement the domain boundary

1. Open one session per immutable scene and seed. Count frame zero before stepping. Use the typed session protocol in the companion plan and pin solver, model, worker and substep versions.
2. Run fixed reporting steps independently of rendering. Read contact from the engine and return actual observations. The probe at 37 ticks stops early and must remain inconclusive.
3. Bound the in-memory frame list to the conformance run. Keep run and generation with each message. Save raw observations and engine choice in the spike evidence, with no authorization credit.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Ignore obsolete generations, dispose on failure or exit and preserve the terminal cutoff. The existing scripted Lab must stay visibly separate from measured results. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event.

Connect a test driver at `tests/drivers/PG-20.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Compare seed 17 and two additional seeds against the free trajectory formula and measured stop contact. Block the worker import, retry and count remaining listeners.

## 4 · Close the failure path

WASM load failure yields a labeled fallback or unavailable state without authoritative evidence. Terminate partially opened workers, preserve the last accepted cursor and display Retry or a clearly marked fixture. Reopen under a fresh generation. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-20`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare worker event streams, peak memory and asset loading on Amplify preview. Record each of the [six criteria](acceptance-criteria.md) with actual evidence. [PG-20 physics protocol and ten additional checks](simulation-lifecycle.md)
