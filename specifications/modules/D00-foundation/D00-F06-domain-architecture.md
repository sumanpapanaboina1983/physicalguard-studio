# D00-F06 · Domain architecture

**D00 / P0 / F006** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 5 is one valid topological order.

## Outcome and journey
Establish a reproducible local project, accountable AWS usage and a reachable deployment. The delivery lead should be able to verify this result independently.

> Pinned input produces identical reason codes in Node and the browser adapter.

**Prerequisites** — [D00-F03](../../modules/D00-foundation/D00-F03-project-scaffolding.md)  
**Direct consumers** — D00-F07, PG-20, PG-04.2, PG-05.1. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F006-01 — CoreFacade
Define typed ports for clock, store, policy, simulator and verification. Route the same fixture through a headless adapter and UI service. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F006-01 — Failure semantics
Importing DOM, cloud SDK or model packages into the core fails the boundary test. Never commit cloud credentials or conflate local success with public availability.

## Architecture, data and integration
- Primary ownership under `infrastructure`. Add or adapt `CoreFacade` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `evaluate(snapshot,requirements,evidence,clock) → assessment`. No new network endpoint is implied by an internal signature.
- Bind snapshot, requirements, evidence, clock to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Keep secrets in the host credential chain. Save only redacted verification facts. Separate local from preview and public targets.

## Existing interface and change surface
Domain layer · packages/core/src and packages/contracts/src. Keep browser and SQL imports out. Exercise functions directly and through apps/api/src. Use [integration map](../../experience-design/screen-integration-map.md). No new end-user page is required.

## Reproducible example for D00-F06
**Setup and action** — Freeze input with missing site. Run the identical JSON through the domain package under Node and the Studio adapter with different wall clocks.

**Independent check** — Both return hold with the same missing-site reason and no side effects. Pass a valid site and compare the matched rule IDs too.

Use this as a proposed fixture for TS-F006-01 and TS-F006-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/D00-F06.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F006-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F006-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F006-01 — Expected outcome
Verifies: FR-F006-01

With the prerequisites satisfied in a fresh scope, exercise `CoreFacade`. Pinned input produces identical reason codes in Node and the browser adapter.

### AC-F006-02 — Negative case
Verifies: BR-F006-01

Vary only the failure condition. Importing DOM, cloud SDK or model packages into the core fails the boundary test. Preserve the last valid state and surface a specific reason.

### TS-F006-01 — Unit and contract
Covers: AC-F006-01, AC-F006-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Replay a saved fixture from a clean process without network. Do not use the implementation to calculate the expected value.

### TS-F006-02 — Integration and end to end
Covers: AC-F006-01, AC-F006-02

Drive core through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Replay a saved fixture from a clean process without network. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/D00-F06/` using [verification template](../../templates/verification-report-template.md). Applicable standards include LOCAL_DEVELOPMENT_STANDARD, CLOUD_DEPLOYMENT_STANDARD, PERFORMANCE_AND_COST_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-01](../../../references/v1.3/modules/M01_application_foundation_and_access.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** HealthCheck -> hosting/build/backend readiness; config via environment variables; no private keys in client.

**Acceptance criteria (planned).** Fresh browser opens public URL and reaches demo; schema migration and seed run twice without duplication; deployed smoke tests pass; Amplify skill usage retained.

**PG-01.A — Headless core (P0).** Components: CoreFacade, InMemoryRepositories, ClockPort, SimulatorPort, ContractTestRunner. `evaluate(snapshot, dependencies, evidence, now) -> impact, requirements, eligibility` must not import AWS/Next.js/PostgreSQL/browser or LLM libraries. Pure algorithms return reasons; identity and transactions remain in application layer. Acceptance: offline Node fixture runs compare→impact→evidence→eligibility without cloud credentials; same deterministic inputs yield same domain output in Studio; static dependency check rejects forbidden imports. Browser physics need not run on Node.

**PG-01.B — Public contracts (P0).** Components: SchemaRegistry, CanonicalHasher, VersionValidator, ExampleCorpus. Publish JSON Schemas (Draft 2020-12 proposed) for PAI-BOM, capability, assumption/graph, scenario, policy, evidence and passport. Include schemaVersion, IDs, provenance and examples; version migration is explicit. Acceptance: validate one positive and negative fixture per schema, reject unsupported major version, stable hash for reordered object keys, preserve action array order. No external standards compliance claimed.

**Full product extension.** Enterprise branded workspaces, private deployments.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/D00-F06.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](D00-F06-domain-architecture/README.md), [acceptance and tests](D00-F06-domain-architecture/acceptance-criteria.md) and [Claude Code prompt](D00-F06-domain-architecture/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
