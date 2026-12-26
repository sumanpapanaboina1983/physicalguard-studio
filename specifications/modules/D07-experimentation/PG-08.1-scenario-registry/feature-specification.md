# PG-08.1 · Scenario registry · scope

## User and value

As the validation engineer, I need to verify the following outcome before moving on.

> Search AS-04 and retrieve its controlled-access and contradiction cases with test versions.

**FR-F056-01** — Create versioned behavior and governance scenarios, preconditions, required observations, seed and invariant markers. Grow to 30–40 distinct cases.

**BR-F056-01** — Duplicate scenario revision or missing required claim rejects catalog activation.

## Walkthrough

1. Publish two versions of a controlled-access scenario, both referencing AS-04. Query the older pinned version then try adding it a second time.
2. The historical query remains stable. Reject the duplicate. Current catalog lists the intended active version and all mandatory assumptions.
3. Query AS-04, attempt an unsupported duplicate and open an older revision. Verify the prior expected outcomes did not change.

Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Partition the starter catalog into 16 behavior and 20 governance cases. Assign actual claim and assertion links before using the starter descriptions for execution. Index by catalog version, scenario ID and revision. Keep expected predicates under independent review and separate from controller labels. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-08.1-scenario-registry.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
