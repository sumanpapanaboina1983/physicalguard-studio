# PG-11.3 · Expiry revocation

**v3 handoff** · Existing source root `packages/authorization/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

**D08 · F068 · P0 · Step 55 · Implementation unverified**

Release reviewer · A record valid immediately before expiry is invalid exactly at expiry and history remains available.

## Begin here

[Original requirement brief](../PG-11.3-expiry-revocation.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-11.2](../../../modules/D08-evidence-authorization/PG-11.2-assurance-passport/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [D01-F08](../../../modules/D01-studio/D01-F08-guided-demo/README.md), [PG-17.1](../../../modules/D10-product-assurance/PG-17.1-integrated-testing/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/authorization/src/ValidityResolver.ts`. Preserve equivalent working modules in the checkout.
- S07 · #evidence → Passports and Challenge in js/views-trust.js. Preserve PG.passportJSON, frozen evidence and separate current standing. Keep site, loss and expiry distinct.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-11.3` from the repository root. Check `npm run cases -- PG-11.3` before changing the product. A local projection driver is included. It tests a small deterministic decision only. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
