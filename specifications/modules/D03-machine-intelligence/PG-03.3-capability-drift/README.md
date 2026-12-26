# PG-03.3 · Capability drift

**v3 handoff** · Existing source root `packages/machines/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**D03 · F032 · P0 · Step 27 · Implementation unverified**

Machine owner · Changing a payload bound is classified separately from a newly observed behavior.

## Begin here

[Original requirement brief](../PG-03.3-capability-drift.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-02.4](../../../modules/D03-machine-intelligence/PG-02.4-manifest-comparison/README.md), [PG-03.2](../../../modules/D03-machine-intelligence/PG-03.2-capability-observation/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-06.1](../../../modules/D06-assurance-intelligence/PG-06.1-change-impact-analysis/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/machines/src/DriftClassifier.ts`. Preserve equivalent working modules in the checkout.
- S03 · #machines in js/views-machines.js V.mCaps and V.explorer. Preserve trace drill-down, declared versus observed capabilities, composition and separate permission state.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-03.3` from the repository root. Check `npm run cases -- PG-03.3` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
