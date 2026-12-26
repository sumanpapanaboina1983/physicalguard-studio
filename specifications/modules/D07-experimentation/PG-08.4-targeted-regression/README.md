# PG-08.4 · Targeted regression

**v3 handoff** · Existing source root `packages/experiments/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

**D07 · F059 · P0 · Step 46 · Implementation unverified**

Validation engineer · AS-04 change selects RT-2 and ordinary-work RT-1 even if only the restricted case changed.

## Begin here

[Original requirement brief](../PG-08.4-targeted-regression.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-06.3](../../../modules/D06-assurance-intelligence/PG-06.3-incremental-assurance/README.md), [PG-08.2](../../../modules/D07-experimentation/PG-08.2-experiment-execution/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-16](../../../modules/D07-experimentation/PG-16-benchmarking/README.md), [PG-10.1](../../../modules/D08-evidence-authorization/PG-10.1-release-gate/README.md), [PG-13.3](../../../modules/D09-ai-intelligence/PG-13.3-remediation-advisor/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/experiments/src/TestSelector.ts`. Preserve equivalent working modules in the checkout.
- S10 · #lab → Validation in js/views-lab.js V.validation, V.vCat and V.vCov. Bind the existing catalog, selection and coverage panels to measured results and show unknowns.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-08.4` from the repository root. Check `npm run cases -- PG-08.4` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
