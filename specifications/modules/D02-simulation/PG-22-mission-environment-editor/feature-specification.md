# PG-22 · Mission environment editor · scope

## User and value

As the robotics engineer, I need to verify the following outcome before moving on.

> Editing Warehouse A to B creates a new identifier while the original plan remains retrievable.

**FR-F021-01** — Add constrained plan editing with keyboard coordinates, selectable mission, fixture profile, asset class, control mode and setup diff. Allow reversible demo clock changes.

**BR-F021-01** — Negative zone size, off-map target or unknown asset prevents save and selects the invalid field.

## Walkthrough

1. Clone Warehouse A. Change site to B and set a zone width to −1 m. Correct the width and save twice using one request key.
2. First edit flags width with no new snapshot. Fixed input produces one new ID. Load both versions and confirm A’s geometry never changed.
3. Edit only the site and reopen both snapshots in plan view. Confirm coordinates and digest of the earlier snapshot are unchanged.

Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Compute a human-readable diff of site, target, boundary and seed. Highlight invalid fields and render a non-authoritative preview. Index immutable snapshots by workspace and parent. Reuse the result for a repeated request key. A changed request under the same key conflicts. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-22-mission-environment-editor.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
