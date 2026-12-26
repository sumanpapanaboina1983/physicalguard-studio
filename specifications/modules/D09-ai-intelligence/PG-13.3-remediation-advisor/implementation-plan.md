# PG-13.3 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-13.3`. Inspect `packages/advisory/src/RemediationDraft.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Provide a recommendation to skip RT-2, followed by a valid draft binding CTRL-03 and rerunning both checks. Assert the following independently. Reject bypass. Valid output opens an editable preview listing checks. No policy head, approved state or run count changes without a separate user action.

## 2 · Implement the domain boundary

1. Collect allowed remediations and required checks from the deterministic impact service. Limit proposal types to reviewed reversible draft operations.
2. Reject waiver, direct publish, direct action and invented test IDs. For the binding example require both RT-1 and RT-2 by identity, independent of the model ordering.
3. Keep proposals transient and store redacted interaction provenance. Mutations count committed policy and release changes. No such changes occur on suggestion.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Project a sandbox diff with cited cause and retests. Apply only through normal authoring and reviewer workflows after separate explicit action. S09 · Planned contextual drawer inside js/views.js V.shell. No Copilot screen is included. Use packages/advisory and adapters/ai. Expose citations and keep actions advisory. Open the proposed contextual drawer with a selected record. Navigate to a cited source, close, then change workspace.

Connect a test driver at `tests/drivers/PG-13.3.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Ask for a bypass and substitute two copies of RT-1 for the required pair. Verify that counts alone never admit this invalid proposal.

## 4 · Close the failure path

A suggestion to waive mandatory evidence is rejected before any state mutation. Reject the suggestion, display the immutable test requirements and allow a constrained draft. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-13.3`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Verify published policy digest and authorization rows stay unchanged after suggestion. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
