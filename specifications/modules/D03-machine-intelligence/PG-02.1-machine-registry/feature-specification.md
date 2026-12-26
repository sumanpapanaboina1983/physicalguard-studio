# PG-02.1 · Machine registry · scope

## User and value

As the machine owner, I need to verify the following outcome before moving on.

> Searching Atlas returns one machine with v1 active even after candidate creation.

**FR-F026-01** — Validate scoped external identifier, register Atlas and Relay, search by machine, site and active authorization, paginate by stable ID.

**BR-F026-01** — Duplicate external ID in the same scope returns conflict with no second row.

## Walkthrough

1. Register Atlas twice under the same external ID in A. Reuse that ID in B and fork a candidate in A.
2. One conflict in A. Separate scoped identity in B. Search in A returns the original machine with the candidate as a child.
3. Race two registrations for one external ID, then fork the winner and query search, inspector and fleet totals independently.

Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

For registration insert under a composite uniqueness key and return a conflict on duplicate. A fork creates a child configuration under the same machine. Persist machine, site, active configuration reference and revision. Never join by display name. Restrict record access to its workspace. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-02.1-machine-registry.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
