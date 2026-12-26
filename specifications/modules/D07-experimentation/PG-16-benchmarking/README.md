# PG-16 · Benchmarking

**v3 handoff** · Existing source root `packages/experiments/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

**D07 · F060 · P0 · Step 50 · Implementation unverified**

Validation engineer · Identical comparable runs show counts, matched judgments and links to raw case results.

## Begin here

[Original requirement brief](../PG-16-benchmarking.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-08.4](../../../modules/D07-experimentation/PG-08.4-targeted-regression/README.md), [PG-10.1](../../../modules/D08-evidence-authorization/PG-10.1-release-gate/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [D01-F08](../../../modules/D01-studio/D01-F08-guided-demo/README.md), [PG-29](../../../modules/D07-experimentation/PG-29-comparative-experiments/README.md), [PG-17.3](../../../modules/D10-product-assurance/PG-17.3-performance-cost/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/experiments/src/compare.mjs and a separate BenchmarkHarness caller`. Preserve equivalent working modules in the checkout.
- S10 · #lab → Validation → Benchmark in js/views-lab.js V.vBench with js/catalog.js. Pin the comparison scope and distinguish the demo catalog from real test timings.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-16` from the repository root. Check `npm run cases -- PG-16` before changing the product. A local projection driver is included. It tests a small deterministic decision only. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
