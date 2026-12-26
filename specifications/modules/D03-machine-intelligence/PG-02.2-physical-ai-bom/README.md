# PG-02.2 · Physical AI BOM

**v3 handoff** · Existing source root `packages/machines/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**D03 · F027 · P0 · Step 20 · Implementation unverified**

Machine owner · Export then reimport preserves component identities, versions and canonical digest.

## Begin here

[Original requirement brief](../PG-02.2-physical-ai-bom.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-02.1](../../../modules/D03-machine-intelligence/PG-02.1-machine-registry/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-21](../../../modules/D02-simulation/PG-21-robot-controllers/README.md), [PG-02.3](../../../modules/D03-machine-intelligence/PG-02.3-configuration-versioning/README.md), [PG-03.1](../../../modules/D03-machine-intelligence/PG-03.1-capability-registry/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/machines/src/ManifestCodec.ts`. Preserve equivalent working modules in the checkout.
- S03 · #machines in js/views-machines.js V.registry, V.regForm, V.machine, V.mConf and V.partList. Bind versioned manifests to the existing editor, fork and part inspector.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-02.2` from the repository root. Check `npm run cases -- PG-02.2` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
