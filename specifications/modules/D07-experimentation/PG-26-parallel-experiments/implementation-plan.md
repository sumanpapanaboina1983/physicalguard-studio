# PG-26 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-26`. Inspect `packages/experiments/src/BranchPool.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Run branches X and Y with seed 17 and separate stores. Terminate X after tick 30, leaving Y active. Assert the following independently. Compare Y to an isolated reference run. X remains incomplete and cannot release Y’s lease. Cleanup leaves zero workers.

## 2 · Implement the domain boundary

1. Freeze a base snapshot and derive independent branch IDs, patches and random streams. Copy mutable state for each worker and share only immutable assets.
2. Admit through the resource supervisor. Maintain bounded concurrency, per-job deadlines and deterministic reporting order independent of completion order.
3. Keep a branch-to-lease mapping plus an immutable terminal record. Reconcile callbacks using branch ID and generation. Never retry by overwriting a finished branch.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

On crash preserve sibling results and release only the crashed lease. The matrix assumes all non-crashed jobs finish successfully and workers overlap up to capacity. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event.

Connect a test driver at `tests/drivers/PG-26.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Run the same inputs serially and with concurrent workers, force reverse completion order and terminate one branch midway.

## 4 · Close the failure path

Worker crash or cancellation releases only its own lease and cannot report pass. Release the failed branch only. Preserve valid siblings and disallow a complete comparison until the failed branch is rerun. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-26`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare categorical outcomes and peak worker counts with serial control. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
