# D02-F07 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D02-F07`. Inspect `packages/simulation/src/WorkerBudget.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Use two worker slots. Start A and B, queue C, kill B and deliver its final callback twice. Assert the following independently. C acquires one slot, A keeps its state and peak active count stays at two. Terminating all work returns lease count to zero.

## 2 · Implement the domain boundary

1. Serialize admissions by workspace and global budget. Validate maximum bytes, execution deadline and available slots before issuing a unique lease.
2. Queue excess work in bounded FIFO order. A release tombstone prevents duplicate callbacks from decrementing active leases. The matrix starts with an empty queue.
3. Maintain active IDs, generation, expiry, bytes and wait order in a supervisor. Reconcile leaked leases on worker exit and refuse requests over the total byte budget.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Kill a timed-out worker, mark the specific run incomplete and release buffers before admitting exactly one next job. Reset cancels all outstanding workspace leases. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event.

Connect a test driver at `tests/drivers/D02-F07.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Use a two-slot pool with a third waiting job. Deliver crash and timeout for the same holder and check the waiting job starts only once.

## 4 · Close the failure path

Worker crash marks run incomplete and releases its lease, never transfers state to the next run. Terminate the specific worker, reclaim its byte allocation once and admit the next eligible request. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D02-F07`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Measure live worker count and retained buffers after repeated resets. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
