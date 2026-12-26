# PG-18.1 · Deployment verification · scope

## User and value

As the independent reviewer, I need to verify the following outcome before moving on.

> Public URL resolves to submitted revision with interactive demo and functioning scoped persistence.

**FR-F080-01** — Verify public HTTPS from signed-out clean context, load assets, exercise core actions and record rollback target and checks during judging.

**BR-F080-01** — Password gate, sleeping unavailable backend or missing worker asset blocks ship even if HTTP returns 200.

## Walkthrough

1. Use a clean signed-out profile on the public candidate. Load a worker, persist a scoped run, reload, then test a controlled preview with its worker asset omitted.
2. Verify exact submitted revision and stored run. Reject the broken preview even when the root returns 200. Do not disrupt the public deployment.
3. Check the candidate from an independent network and repeat the cold-start flow after inactivity. Confirm rendered source labeling as well as asset responses.

A guessed value, test fixture or empty job cannot be evidence of a successful release. Keep the work in its operator or engineering workflow. Do not add a navigation destination.

## Decision boundary

Run a bounded simulation and verify a scoped write after reload and isolation in a second fresh session. A successful HTML response alone has no release value. Keep URL, timestamp, build hash, region, browser and observed dependency status with the rollback receipt. Keep operational logs private. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-18.1-deployment-verification.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
