# RT-07 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- RT-07`. Inspect `packages/runtime/src/IncidentImpact.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Attach an M-001 pass from before the incident, a newer pass from another robot, then a fresh matching pass. Assert the following independently. Only the last resolves the follow-up. Timeline retains the adverse finding and references the verifying run, with no retroactive deletion.

## 2 · Implement the domain boundary

1. Resolve affected claim and incident scope first. Require a fresh compatible M-001 verification run started after the documented recovery cutoff.
2. Check provenance, route version, machine, operating context and complete assertion result. Match a pass only when all dependencies remain valid.
3. Link affected claim, incident receipt and validating evidence. Enforce one resolution per task version and retain any subsequent invalidations.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Append a resolution link, preserve the original finding and trigger reassessment. Never directly restore a passport or approve a release. S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward.

Connect a test driver at `tests/drivers/RT-07.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Submit valid evidence for another robot and a pre-incident pass. Neither can resolve this task. Confirm an independently rerun assessment after a valid follow-up.

## 4 · Close the failure path

A previous run, unrelated robot, failed test or aborted replay cannot close it. Keep the verification task open and offer the matched post-recovery route test. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- RT-07`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare claim status with independent evidence times and scope tuple. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
