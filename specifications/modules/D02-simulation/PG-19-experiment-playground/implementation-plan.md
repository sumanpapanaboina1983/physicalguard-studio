# PG-19 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-19`. Inspect `packages/simulation/src/ExperimentCoordinator.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Run two M-002 branches from seed 17. Cancel the candidate as its final observation is queued. Let baseline finish. Assert the following independently. Baseline retains its own terminal status. Candidate stays cancelled. A rerun has a fresh ID and the delayed sample cannot contribute evidence.

## 2 · Implement the domain boundary

1. Resolve the immutable snapshot, controller, policy mode and seed per lane. Freeze inputs before acquiring a worker lease and create run IDs once.
2. Route proposals through the configured isolated interceptor. Append only accepted observations for the current run generation. Track branch outcomes independently.
3. Maintain a run header and per-lane cursor. Uniqueness covers workspace, snapshot and request key. Release each reserved slot on every terminal path.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Cancel persists a cutoff before releasing the lease. Editing completed inputs creates a draft and starts a fresh run only on explicit execution. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event.

Connect a test driver at `tests/drivers/PG-19.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Cancel the right lane while the left finishes. Replay the stale completion callback and confirm the stopped branch generates no new pass.

## 4 · Close the failure path

Editing a completed branch forks a new run. Cancelled work cannot resume through a late callback. Preserve partial telemetry, close the lease and ignore old responses. A rerun acquires a new ID. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-19`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Inspect both run snapshots and verify original evidence remains unchanged. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
