# D00-F08 · CI/CD quality

**v3 handoff** · Existing source root `infrastructure/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the root scripts, local migration and preview runbook. Preserve unresolved owner checks.

**D00 · F008 · P0 · Step 7 · Implementation unverified**

Delivery engineer · A clean checkout verifies a pinned revision and saves test counts.

## Begin here

[Original requirement brief](../D00-F08-cicd-quality.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D00-F03](../../../modules/D00-foundation/D00-F03-project-scaffolding/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-17.1](../../../modules/D10-product-assurance/PG-17.1-integrated-testing/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `.github/workflows/verify.yml and tools/check.mjs`. Preserve equivalent working modules in the checkout.
- CI / verification · tests and evidence. Exercise the actual app and keep internal reports outside public navigation.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- D00-F08` from the repository root. Check `npm run cases -- D00-F08` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.

[Local and preview runbook](../../../../infrastructure/README.md) · [Rules](../../../hackathon/official-rules-reference.md) · [Evidence tracker](../../../hackathon/compliance-checklist.md)
