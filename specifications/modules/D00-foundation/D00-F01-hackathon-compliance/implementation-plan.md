# D00-F01 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D00-F01`. Inspect `infrastructure/register.mjs and tools/readiness.mjs` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Use the 11 HC rows with one declared category. Remove HC03 and duplicate HC02. Assert the following independently. Report both IDs even if the count remains 11. Restore HC03 as pending and retain the blocker until a reviewer checks genuine use.

## 2 · Implement the domain boundary

1. Enumerate HC01 through HC11 independently of the supplied row count. Treat category names as a distinct set checked against the official list, disallow duplicate form fields.
2. Check the team size and the private rights attestation. Produce all blockers, display team, category, rights first in that order. Here review means this subset can proceed to human review.
3. Keep rule version, reviewed URL and date with the register. Commit only sanitized statuses. Never persist personal eligibility files in the app.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Run the existing preflight for evidence completeness separately. Keep HC11 pending through the pre-entry pass. Delivery record · specifications/hackathon and evidence/hackathon-compliance. Use existing public landing links if applicable. No administrative screens. Review the local artifact from a clean checkout, then open any public links in a signed-out context appropriate to their audience.

Connect a test driver at `tests/drivers/D00-F01.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Compare a five-person dry run with a six-person one, then change a valid category to an unlisted tag without changing the count.

## 4 · Close the failure path

Two tags or missing rights confirmation block sign-off. Return changed controls to pending, archive the dated prior reading and recheck the live entry form. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D00-F01`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare tracker manually with the current submission form. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
