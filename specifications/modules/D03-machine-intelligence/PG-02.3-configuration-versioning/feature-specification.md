# PG-02.3 · Configuration versioning · scope

## User and value

As the machine owner, I need to verify the following outcome before moving on.

> Fork 3.8.1 to 4.2.0. Both versions open independently with no inherited authorization.

**FR-F028-01** — Clone an immutable parent, change supported controller fields, record lineage and initial hold, preserve active baseline.

**BR-F028-01** — Concurrent stale parent edit yields a conflict and refresh path.

## Walkthrough

1. Send two different edits against head revision 7. After the first commits, submit the original request again with the same key.
2. The competing stale edit cannot overwrite the first. Identical retry returns the same child ID. Parent approval remains attached to the parent alone.
3. Submit concurrent edits to revision 7 then retry the winner after the head changes. Verify one child and no inherited site approval.

Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Lock the current branch head, validate allowed component changes and create an immutable child. Leave the active machine and original passport untouched. Keep branch pointer and immutable history in separate tables. Bind parent, candidate and request receipt within one transaction. Never clone approval fields. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-02.3-configuration-versioning.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
