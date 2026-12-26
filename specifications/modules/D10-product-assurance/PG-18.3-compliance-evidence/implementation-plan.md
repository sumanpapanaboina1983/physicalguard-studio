# PG-18.3 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-18.3`. Inspect `infrastructure/register.mjs and specifications/hackathon` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Give the reviewer a register with installation proof copied into the usage row and a preview link from a different revision. Assert the following independently. Reject both mismatches. Replace with revision-matched distinct evidence, open in the intended audience context and record reviewer and timestamp.

## 2 · Implement the domain boundary

1. Read HC01 through HC11 in the original register. Require owner, UTC check time, revision and proof pointer for each due row. Separate the receipt from pre-entry evidence.
2. Check installation and actual skill use against distinct material, verify the public audience of each link and quarantine exposed identifiers. Field preflight does not confirm the content.
3. Maintain a private register with sanitized references and separate public index. No identity or payment documents in a public source tree.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Record a second reader’s review of current URLs and revision. Invalidate mismatched proof on deployment change. Run receipt mode only after authorized submission. Delivery record · specifications/hackathon and evidence/hackathon-compliance. Use existing public landing links if applicable. No administrative screens. Review the local artifact from a clean checkout, then open any public links in a signed-out context appropriate to their audience.

Connect a test driver at `tests/drivers/PG-18.3.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Replace a usage link with the installation anchor and point deployment proof at a stale revision. Ensure both discrepancies remain visible after fixing only one.

## 4 · Close the failure path

Missing usage proof, stale deployment URL or exposed credential blocks readiness. Invalidate the changed submission item and request proof from the current revision. Recheck audience permissions. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-18.3`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Have a second reader open every public artifact without owner access. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
