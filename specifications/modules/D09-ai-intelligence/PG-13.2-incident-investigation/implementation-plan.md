# PG-13.2 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-13.2`. Inspect `packages/advisory/src/IncidentExplainer.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Freeze an incident at the pause-request frame. Insert an acknowledgment five frames later and ask for current status at both cursors. Assert the following independently. Earlier answer cannot mention confirmed acknowledgment. Later answer cites its exact frame and still distinguishes observed recovery.

## 2 · Implement the domain boundary

1. Restrict the source query to the selected incident and replay cursor before building any model input. Future events must never reach the prompt or cached result.
2. Construct an ordered factual timeline using request and acknowledgment sequence boundaries. The matrix contains no independent stopped-motion observation.
3. Key summaries by episode, cutoff, permission scope and model version. Redact identities from any retained snippets. Never mutate incident status.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Separate confirmed events from hypotheses and missing signals. Display the cited frame and let a reviewer replay the underlying observation. Require a separate measured event for recovery. S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward.

Connect a test driver at `tests/drivers/PG-13.2.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Generate a late-cursor summary then seek backwards to just before the request. Ensure neither the rendered text nor the next model request contains future acknowledgment.

## 4 · Close the failure path

No telemetry cannot become proof of safe recovery. Later events stay hidden during replay. Discard the contaminated response, expire the cache entry and regenerate from the authorized prefix only. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-13.2`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare answer timeline with the incident record at two cutoffs. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
