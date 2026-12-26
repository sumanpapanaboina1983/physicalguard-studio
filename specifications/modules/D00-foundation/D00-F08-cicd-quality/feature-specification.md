# D00-F08 · CI/CD quality · scope

## User and value

As the delivery engineer, I need to verify the following outcome before moving on.

> A clean checkout verifies a pinned revision and saves test counts.

**FR-F008-01** — Separate dependency install, lint, typecheck, unit, contract, integration, browser and artifact retention steps. Set minimum workflow permissions.

**BR-F008-01** — A failing assertion or empty required suite blocks promotion.

## Walkthrough

1. Run the pipeline against one failing assertion, an empty required suite and a corrected fixture on three temporary revisions.
2. Only the last may reach a preview gate. Inspect each result for exact commit, suite name, actual count and a redacted failure attachment.
3. Simulate an empty report returned with exit zero and a required suite reported as skipped. Both must keep preview promotion closed.

Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target. Keep the work in its operator or engineering workflow. Do not add a navigation destination.

## Decision boundary

Run offline, feature, regression and browser suites as independent jobs with least privilege. Parse machine-readable counts and exit statuses even if another job fails. Associate reports with commit, lock digest, environment and attempt. A prior green report cannot replace a failed rerun. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D00-F08-cicd-quality.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
