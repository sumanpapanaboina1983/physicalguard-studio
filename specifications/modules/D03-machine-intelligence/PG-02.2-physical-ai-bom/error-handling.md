# PG-02.2 · error and recovery

**Proposed diagnostic** — `MISSING_COMPONENT`

Observed progression — parsed → resolved → hashed → stored.

## Failure to reproduce first

Duplicate component, unknown major version or dangling reference fails without modifying the active manifest. 

Round-trip two manifests with reversed keys and equivalent components. Change only one version and require the digest to change. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.

## Recovery sequence

1. Identify which part of the operation completed. Retain original bytes privately, normalized form and digest separately. Use uniqueness per workspace, manifest revision and component ID. Reject partial imports.
2. Report the owning and referenced component IDs. Correct the source and stage a complete reimport.
3. Retry from a verified context. Order-independent digest is stable. Dangling reference identifies B and C. Last valid manifest and active pointer remain unchanged.
4. Independently validate the exported object and compare canonical components. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
