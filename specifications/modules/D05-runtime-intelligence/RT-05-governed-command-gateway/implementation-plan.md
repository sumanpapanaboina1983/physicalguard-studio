# RT-05 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- RT-05`. Inspect `packages/runtime/src/CommandGateway.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Stub one successful simulated send, lose the acknowledgment and repeat the identical command ID. Later deliver the matching acknowledgment twice. Assert the following independently. One outbound send. State remains unconfirmed until acknowledgment. Confirmation of physical effect still requires a separate observed event.

## 2 · Implement the domain boundary

1. Resolve current robot, episode, proposal authorization and allowed simulated action. Reject revoked or stale approvals before reserving a command ID.
2. Invoke only the PG-23.2 simulated boundary with an idempotent command key. Correlate replies to robot and command. Treat duplicates in this projection as no new send.
3. Persist ordered requested, sent, acknowledged and observed records. Preserve late replies for reconciliation with no automatic re-dispatch.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

On dropped acknowledgment expose unconfirmed state and query prior receipt. Even a matching acknowledgment requires separate observed motion confirmation. S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward.

Connect a test driver at `tests/drivers/RT-05.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Interrupt the acknowledgment after the simulated receiver commits. Retry the same request and confirm the receiver sees one command only.

## 4 · Close the failure path

Dropped acknowledgment shows unconfirmed status, never retries blindly or claims completion. Show unconfirmed status and reconcile by command ID. Never resend on an ambiguous outcome. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- RT-05`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare transport spy and observed robot motion with the command log. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
