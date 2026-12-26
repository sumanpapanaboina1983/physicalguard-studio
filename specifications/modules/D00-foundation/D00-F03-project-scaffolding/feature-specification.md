# D00-F03 · Project scaffolding · scope

## User and value

As the delivery engineer, I need to verify the following outcome before moving on.

> Clean checkout starts current welcome and runs the offline suite with no AWS profile.

**FR-F003-01** — Pin Node and package manager, add strict TypeScript workspaces, preserve Studio entry and isolate portable libraries.

**BR-F003-01** — A second initialization must leave edited source intact.

## Walkthrough

1. Record the digest of js/twin.js. Change one comment locally. Run bootstrap twice in a disposable checkout.
2. Neither pass replaces the comment. Compare counts of shell nodes and scripts against the original, then launch without AWS environment variables.
3. Start from paths containing spaces. Compare the original and edited working tree after a second initialization and exercise both welcome actions.

Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Prepare only missing workspace metadata in a temporary directory. Validate the welcome page and imports before atomic installation. Count metadata installs as writes. Track a baseline tree digest and six route names in the bootstrap report. Restore only this invocation’s newly created metadata on failure. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D00-F03-project-scaffolding.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
