# PG-18.1 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-18.1`. Inspect `tests/deployment and infrastructure/aws` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Use a clean signed-out profile on the public candidate. Load a worker, persist a scoped run, reload, then test a controlled preview with its worker asset omitted. Assert the following independently. Verify exact submitted revision and stored run. Reject the broken preview even when the root returns 200. Do not disrupt the public deployment.

## 2 · Implement the domain boundary

1. Resolve the reviewed app URL and revision from a deployment receipt. Use a clean profile without owner authentication and verify shell, static assets and a visible build stamp.
2. Run a bounded simulation and verify a scoped write after reload and isolation in a second fresh session. A successful HTML response alone has no release value.
3. Keep URL, timestamp, build hash, region, browser and observed dependency status with the rollback receipt. Keep operational logs private.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Exercise failure and rollback on a controlled preview only. If the public revision regresses retain incident evidence and repeat checks against the restored deployment. Operator runbook · infrastructure and evidence/deployment-verification. Surface only user-relevant availability or fallback in V.shell. Capture one operator workflow with a successful receipt and another with an unavailable dependency. Inspect the existing user-facing fallback where relevant.

Connect a test driver at `tests/drivers/PG-18.1.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Check the candidate from an independent network and repeat the cold-start flow after inactivity. Confirm rendered source labeling as well as asset responses.

## 4 · Close the failure path

Password gate, sleeping unavailable backend or missing worker asset blocks ship even if HTTP returns 200. Escalate the failed URL, check backend readiness and restore the approved revision before retesting in a new profile. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-18.1`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Repeat from an independent network and inspect application build stamp. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
