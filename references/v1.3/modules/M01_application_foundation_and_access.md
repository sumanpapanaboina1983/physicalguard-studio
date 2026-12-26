# M01 | Application foundation and access

**Purpose:** Establish a public, isolated, deployable product shell.

**Depends on:** None (first).

**Proposed screens/routes:** /; /demo; /studio; /settings

**Shared components:** Application shell, layout, design tokens, session middleware, persistence ports, deployment config

## PG-01 — Amplify application foundation (P0)

**Functional definition.** Deliver a Next.js TypeScript shell, product landing page and navigation to guided and expert modes. Validate actual hosting, database, data API and trusted server execution before committing to the integration design.

**Build components.** AppShell, LandingPage, Navigation, HealthCheck, AmplifyAdapter, MigrationRunner.

**Interface / data contract.** HealthCheck -> hosting/build/backend readiness; config via environment variables; no private keys in client.

**Acceptance criteria (planned).** Fresh browser opens public URL and reaches demo; schema migration and seed run twice without duplication; deployed smoke tests pass; Amplify skill usage retained.

**PG-01.A — Headless core (P0).** Components: CoreFacade, InMemoryRepositories, ClockPort, SimulatorPort, ContractTestRunner. `evaluate(snapshot, dependencies, evidence, now) -> impact, requirements, eligibility` must not import AWS/Next.js/PostgreSQL/browser or LLM libraries. Pure algorithms return reasons; identity and transactions remain in application layer. Acceptance: offline Node fixture runs compare→impact→evidence→eligibility without cloud credentials; same deterministic inputs yield same domain output in Studio; static dependency check rejects forbidden imports. Browser physics need not run on Node.

**PG-01.B — Public contracts (P0).** Components: SchemaRegistry, CanonicalHasher, VersionValidator, ExampleCorpus. Publish JSON Schemas (Draft 2020-12 proposed) for PAI-BOM, capability, assumption/graph, scenario, policy, evidence and passport. Include schemaVersion, IDs, provenance and examples; version migration is explicit. Acceptance: validate one positive and negative fixture per schema, reject unsupported major version, stable hash for reordered object keys, preserve action array order. No external standards compliance claimed.

**Full product extension.** Enterprise branded workspaces, private deployments.

## PG-25 — Isolated judge sessions (P0)

**Functional definition.** Create a private disposable workspace from read-only seed data. Use opaque server-issued session identifiers, scoped records, expiry and reset. Demo approval is labeled and never enterprise authority.

**Build components.** DemoSessionService, SessionGuard, SeedSnapshotRepository, ResetSessionAction, CleanupJob.

**Interface / data contract.** createSession(seedId) -> session cookie + workspace; reset creates new namespace; expiry configurable.

**Acceptance criteria (planned).** Two independent browsers cannot read or modify each other’s records by changing IDs; reset does not alter seed or other session; expired session denied.

**Full product extension.** Production organizations, tenancy, SSO and RBAC.

## Module completion gate

All P0 features above satisfy their acceptance conditions with actual observable outputs, automated verification where appropriate, scoped integration with dependent modules, and documented error paths. P1 work is optional and must not weaken P0. P1-T is a prioritized feasibility-gated P1 alternative, not a second mandatory implementation. Provide test evidence and an integration demo at handoff.

## v1.3 judging and release acceptance

See `../hackathon/05_FEATURE_TRACEABILITY.md` and the release gates in `02_JUDGING_AND_RELEASE.md`. These checks supplement existing feature acceptance criteria.

| Feature | Module | Priority | Criteria | Evidence | Acceptance | Status |
|---|---|---|---|---|---|---|
| PG-01 | M01 | P0 | J01,J02 | Public Amplify shell and skill-linked commit | Fresh browser loads; offline core contract passes | Planned |
| PG-25 | M01 | P0 | J02 | Two private judge sessions | Cross-session access denied and reset isolated | Planned |

W-00 is mandatory before W0: install Toolkit and Amplify skill, prove real usage, establish public shell and cost baseline (HC02–HC05).
