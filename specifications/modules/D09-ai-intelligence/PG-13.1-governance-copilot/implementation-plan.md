# PG-13.1 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-13.1`. Inspect `packages/advisory/src/GroundedAnswer.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Ask why v2 is held with only RT-2 missing. Inject a response citing nonexistent EV-999. Retry with the correct linked record. Assert the following independently. Discard the fabricated citation. Correct explanation must link the actual missing requirement. Verify identical gate fingerprint before and after both requests.

## 2 · Implement the domain boundary

1. Authorize scoped record retrieval before model access. Freeze the candidate, cursor and relevant blockers and provide only redacted source fragments with stable IDs.
2. Ask for bounded structured facts, unknowns and references. Validate every cited ID and its entitlement. For a held assessment derive factual blocker statements directly from stored reasons.
3. Store a redacted model receipt separately from the assessment. One source is available in this fixture. Limit answer context and expire cached content on scope changes.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

If grounded deterministic facts exist on model failure, render a labeled template with its source. Drop unsupported claims and never offer a control override through the chat. S09 · Planned contextual drawer inside js/views.js V.shell. No Copilot screen is included. Use packages/advisory and adapters/ai. Expose citations and keep actions advisory. Open the proposed contextual drawer with a selected record. Navigate to a cited source, close, then change workspace.

Connect a test driver at `tests/drivers/PG-13.1.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Substitute EV-999 for a valid citation and then request another workspace. Compare authorization fingerprint and inspect the drawer for leaked content.

## 4 · Close the failure path

Unsupported question, invented citation or cross-scope context yields no unsupported recommendation. Suppress unsupported content. Offer the deterministic blocker list and scoped records when available. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-13.1`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Review each assertion against a frozen record bundle and an independent answer key. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
