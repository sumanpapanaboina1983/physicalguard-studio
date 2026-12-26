# PG-02.2 · Physical AI BOM · scope

## User and value

As the machine owner, I need to verify the following outcome before moving on.

> Export then reimport preserves component identities, versions and canonical digest.

**FR-F027-01** — Normalize hardware, firmware, model, tools, software and sensors, validate references, canonicalize ordering and export portable JSON.

**BR-F027-01** — Duplicate component, unknown major version or dangling reference fails without modifying the active manifest.

## Walkthrough

1. Serialize a two-component manifest, permute component order and import. Then give component B a dependency on nonexistent C.
2. Order-independent digest is stable. Dangling reference identifies B and C. Last valid manifest and active pointer remain unchanged.
3. Round-trip two manifests with reversed keys and equivalent components. Change only one version and require the digest to change.

Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Check that every dependency resolves. Sort unordered components by stable ID, normalize object keys and preserve ordered operations. Calculate a versioned canonical digest. Retain original bytes privately, normalized form and digest separately. Use uniqueness per workspace, manifest revision and component ID. Reject partial imports. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-02.2-physical-ai-bom.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
