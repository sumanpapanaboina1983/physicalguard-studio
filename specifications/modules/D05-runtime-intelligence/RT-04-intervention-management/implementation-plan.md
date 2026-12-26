# RT-04 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- RT-04`. Inspect `packages/runtime/src/ProposalReview.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Review the same pause at one millisecond before expiry and exactly at expiry in separate sessions. Reject another proposal with a reason. Assert the following independently. Only the first can produce a valid authorization. The others preserve decision and time with no dispatch token. Local protective action remains independent.

## 2 · Implement the domain boundary

1. Bind the proposed simulated pause to episode, robot, current state and expiration. Show the exact requested action, relevant telemetry and reason.
2. Check reviewer permission, proposal revision and authoritative clock. Record rejection or a single scoped approval. Proposal acceptance itself does not send a command.
3. Persist proposal lifecycle and immutable reviewer receipt. Enforce one final decision per proposal revision with an idempotent retry key.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Recheck validity in RT-05. Local protective stops remain independent events and cannot be suppressed by a rejection. S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward.

Connect a test driver at `tests/drivers/RT-04.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Advance the fake clock from one millisecond before expiration to equality between dialog open and confirm. Confirm no valid authorization survives.

## 4 · Close the failure path

Rejected or expired pause creates no authorization. Edge stop remains an independent event. Close the old decision opportunity, refresh the incident and create a new proposal if still appropriate. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- RT-04`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare event order with the expected state machine and audit actor. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
