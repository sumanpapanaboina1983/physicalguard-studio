# RT-08 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- RT-08`. Inspect `packages/runtime/src/RecordedFleetBridge.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Use a recorded pose at (1,2) m with a known map translation of (3,0) m and zero rotation. Remove the frame mapping. Assert the following independently. First displays (4,2) with replay provenance. Second is quarantined. Inspect adapter configuration for zero publishers or control endpoints.

## 2 · Implement the domain boundary

1. Read an offline recording using a configured message allowlist. Map known robot identifiers, time base, units and frame transforms without initializing a publisher.
2. Apply the approved rigid transform to pose and heading. The test uses translation plus three metres on X with no rotation. Quarantined coordinates are masked test values and must never render.
3. Capture recording digest, transform revision, topic and source timestamp. Use only local test material and no device credentials.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Feed normalized frames through RT-01 with recording provenance. Reject unmapped or inconsistent frames and mark operator controls unavailable. Operator runbook · infrastructure and evidence/deployment-verification. Surface only user-relevant availability or fallback in V.shell. Capture one operator workflow with a successful receipt and another with an unavailable dependency. Inspect the existing user-facing fallback where relevant.

Connect a test driver at `tests/drivers/RT-08.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Replay recorded samples twice, remove the transform for one sample and inspect redraw, quarantine count and the absence of transport publishers.

## 4 · Close the failure path

An unknown transform is quarantined. No hardware publishers or credentials are loaded. Quarantine that sample, identify its source coordinate frame and replay only with a reviewed mapping. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- RT-08`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Replay the same recording through a reference transform and compare poses. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
