# D00-F02 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D00-F02`. Inspect `specifications/hackathon/toolkit-usage-evidence.md` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Give the reviewer an install transcript and a diff without an invocation. Add an invocation pointing to another commit. Assert the following independently. Both sets remain incomplete. Provide a sanitized invocation for the same change and have the reviewer reproduce skill discovery independently.

## 2 · Implement the domain boundary

1. Check the selected CLI and profile privately. Follow the current signed-in tooling instructions, restart the coding session and inspect discovery.
2. Capture a real Amplify skill invocation, repository diff, command result and commit. Compare the invocation target with the diff, keeping installation and usage distinct.
3. Index sanitized installation and use under different artifact references for HC02 and HC03. Keep raw proof out of Git.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Inspect for identifiers and credentials before copying. Quarantine sensitive proof ahead of evaluating completeness. Delivery record · specifications/hackathon and evidence/hackathon-compliance. Use existing public landing links if applicable. No administrative screens. Review the local artifact from a clean checkout, then open any public links in a signed-out context appropriate to their audience.

Connect a test driver at `tests/drivers/D00-F02.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Have another reader find the exact changed file using the recorded session. Repeat against the adjacent commit and require a mismatch.

## 4 · Close the failure path

Installation alone or a screenshot with credentials cannot satisfy usage. Inspect the active CLI and session, restart Claude Code, then capture a genuine matching invocation. Never reconstruct proof from memory. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D00-F02`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Match the preserved invocation to the repository diff and installation transcript. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
