# PG-08.2 · Experiment execution

**v3 handoff** · Existing source root `packages/experiments/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

**D07 · F057 · P0 · Step 45 · Implementation unverified**

Validation engineer · Complete one behavior case and one governance case with independent trace links.

## Begin here

[Original requirement brief](../PG-08.2-experiment-execution.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-08.1](../../../modules/D07-experimentation/PG-08.1-scenario-registry/README.md), [PG-19](../../../modules/D02-simulation/PG-19-experiment-playground/README.md), [PG-08.3](../../../modules/D07-experimentation/PG-08.3-independent-evaluation/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-08.4](../../../modules/D07-experimentation/PG-08.4-targeted-regression/README.md), [PG-26](../../../modules/D07-experimentation/PG-26-parallel-experiments/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/experiments/src/SuiteRunner.ts`. Preserve equivalent working modules in the checkout.
- S10 · #lab → Validation in js/views-lab.js V.validation, V.vCat and V.vCov. Bind the existing catalog, selection and coverage panels to measured results and show unknowns.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-08.2` from the repository root. Check `npm run cases -- PG-08.2` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
