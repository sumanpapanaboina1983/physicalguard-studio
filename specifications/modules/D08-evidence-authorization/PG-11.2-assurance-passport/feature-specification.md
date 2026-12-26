# PG-11.2 · Assurance passport · scope

## User and value

As the release reviewer, I need to verify the following outcome before moving on.

> Rerunning a standard test after approval leaves original evidence IDs unchanged in exported history.

**FR-F067-01** — Generate immutable review snapshot on approval, render paper card and portable JSON, separate current status from as-issued proof.

**BR-F067-01** — Attempted use at Warehouse B is denied while the original Warehouse A record stays visible.

## Walkthrough

1. Issue the v2 passport using evidence set E. Capture canonical export. Repeat RT-1 with a new evidence ID and export the original passport again.
2. Canonical record and E remain unchanged. Current applicability is separate. Warehouse B denial preserves the earlier A authorization history.
3. Export approved v2, rerun RT-1 with a different evidence ID and compare original and later export bytes. Confirm use-time status is computed independently.

Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Serialize historical fields deterministically. Use the single evidence ID in the matrix as a representative member of the immutable list. Never join to latest outcomes while exporting. Store canonical serialized body and digest with issuance. Authorize each export and remove secrets from the model before issuance. Include simulationOnly in all formats. Reproduce the changed evidence IDs after a rerun. Capture an as-issued snapshot exactly once.

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-11.2-assurance-passport.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
