# PhysicalGuard | Engineering decomposition v1.3

## v1.3 — binding hackathon delivery requirements

Preserve all ten modules, 30 PG features (23 P0 / 7 P1 including alternative P1-T paths), original functional definitions and production roadmap. W-00 precedes W0: AWS Agent Toolkit installation, official Amplify skill installation **through the Toolkit**, actual skill use in Claude Code, sanitized proof, public Amplify shell and cost baseline. Amplify is the hackathon application platform; core remains portable. Do not expand P1 at expense of P0 or eligibility. All statuses are planned.

Binding supplementary documents (relative to package root): `hackathon/01_COMPLIANCE.md`, `02_JUDGING_AND_RELEASE.md`, `03_DEMO_AND_STORY.md`, `04_BENCHMARK_AND_VALUE.md`, `05_FEATURE_TRACEABILITY.md` (all inside hackathon/). Apply HC01–HC11, G0–G5 and the feature-level judge evidence to every implementation handoff. The official rules prevail over internal targets.


**Purpose:** Convert the two v1.2 product documents into independently buildable implementation units. This package supplements, not replaces, the story-first MVP and full product specifications. All PG feature identifiers are preserved. Proposed engineering design, not implemented code. P0 = hackathon release requirement; P1 = conditional enhancement. Full-product expansion is a roadmap, not committed MVP work.

## Read this first

A judge should be able to open a public demo, fork an approved virtual warehouse robot, upgrade its controller, observe an unauthorized capability, inspect impacted evidence, introduce an enforcement control, rerun relevant tests, and obtain a scoped simulation-only approval after human demo review. Each module below supports a stage of this story. The warehouse is the only mandatory interactive world. No physical hardware, GPU server or independent microservices are required. A real AI planner or learned policy is a prioritized P1-T outcome, not a prerequisite for P0; investigate and choose one path during W0. If unavailable, disclose deterministic controllers rather than call them learned AI.

**Source hierarchy:** MVP v1.3 determines scope; full product v1.3 determines long-term direction; this package defines proposed component boundaries and testable decomposition. Resolve conflicts explicitly before implementation. All proposed routes, class names, thresholds and implementation order can be refined by architecture spikes without changing feature semantics. Existing source references are retained in the original specs; no new market or hackathon eligibility claims are made here.

### Shared scope and release contract (baseline 1.2)
P0 = mandatory hackathon capability; P1-T = prioritized, feasibility-gated target (a subset of P1); P1 = optional after core reliability; P2 = future product. Existing PG-01–PG-30 identifiers and ten modules are retained. There are 23 P0 and 7 P1 features; PG-27 and PG-28 are alternative P1-T options, not two compulsory implementations. Sub-requirement IDs below extend existing features rather than introduce new top-level features.

- **P0:** headless TypeScript assurance core, public versioned schemas, explicit assumption modeling, assumption-aware incremental impact and evidence reuse, one executable composite-capability example, reproducible benchmark, simulation-only authorization, open-source license and dependency review, plus all previous P0 requirements.
- **P1-T:** aim to ship one genuine AI integration (PG-27 bounded Bedrock planner OR PG-28 licensed learned policy). Test both paths only as short feasibility investigations; select one by the W0 exit. Do not represent a mock controller as learned AI. If neither is feasible, retain deterministic v1/v2, explain the limitation and keep the complete P0 demo intact.
- **P1:** minimal CLI and one GitHub Actions configuration-change gate (PG-14), Copilot, additional scenario packs, parallel disposable experiments and counterfactual comparison matrix (PG-26/29). Sequential baseline/candidate/remediation comparison remains P0. No independent SDK distribution required; typed library entry points are P0.
- **P2:** CycloneDX, SACM, Gemara, in-toto/Sigstore interoperability; signed passports and external trusted execution; real robot/IT/OT integrations, certified safety-system interfaces and production runtime assurance.
- **Open-source:** use an OSI-approved license; Apache-2.0 is the proposed choice subject to employer IP clearance and dependency/model/asset license review. Verify current competition rules before submission. No unlicensed weights, assets or proprietary client data. Record actual results and known limitations.


## Module map

| Module | Responsibility | Features | Dependencies |
|---|---|---|---|
| M01 | Application foundation and access | PG-01, PG-25 | None (first). |
| M02 | Machine registry and capability intelligence | PG-02, PG-03 | M01 |
| M03 | Operational policy and enforcement | PG-04, PG-23 | M01,M02 |
| M04 | Assurance graph and change-impact analysis | PG-05, PG-06 | M02,M03 |
| M05 | Virtual Physical AI laboratory | PG-07, PG-19, PG-20, PG-21, PG-22, PG-24 | M02,M03; M06 trace contract agreed first |
| M06 | Experimentation, validation and evidence | PG-08, PG-09, PG-16, PG-26, PG-29 | M02,M03,M04; M05 adapter contract (develop in parallel) |
| M07 | Release authorization and assurance passports | PG-10, PG-11 | M03,M04,M06 |
| M08 | Enterprise studio and product experience | PG-12, PG-30 | M01; progressively integrate M02–M07 |
| M09 | AI and ecosystem extensions | PG-13, PG-14, PG-15, PG-27, PG-28 | M02–M07 contracts stable |
| M10 | Quality engineering and hackathon delivery | PG-17, PG-18 | Cross-cutting from M01; release after M01–M08 |

## Architecture: modular monolith, not microservices

- `apps/web`: Next.js routes, UI, session handling, server actions/API and rendering. No trusted release logic in client components.
- `packages/domain`: immutable types, canonical JSON/hash, IDs, schema validators and scope definitions. No framework or AWS dependency.
- `packages/governance`: policy, capability comparison, graph traversal, impact selection, applicability and gate. Pure domain algorithms and typed ports.
- `packages/simulation`: simulator and controller ports, selected physics adapter, worker, trace protocol, browser renderer adapter. No cloud credentials or production device transport.
- `packages/evaluation`: scenario definitions, independent oracle, runner and metrics. Oracle must not call selection algorithm or reuse controller's success flag.
- `packages/application`: use-case orchestration, workspace/role checks, transactions, evidence, reviews, audit; repositories via interfaces.
- `packages/infrastructure`: Amplify/database adapters, migrations, seed packs, optional Bedrock integration. Server-only credentials.
- `tests`: unit, contract, integration, e2e, security, benchmark fixtures. `docs`: architecture decisions, evidence and submission assets.

Proposed workspace layout; use a single application with internal folders instead if monorepo tooling adds friction. Dependency direction: web/application -> domain/governance/evaluation ports; infrastructure implements ports; simulation communicates via versioned message contracts. Avoid circular imports and duplicate policy/oracle implementations. The P0 path runs without Bedrock.

### Package distribution and public boundaries
Retain the existing seven technical packages and one repository. Core = domain/governance plus pure evaluation entry points; Schemas = public versioned JSON files; SDK = typed exports (P0), published SDK later; Lab = simulation; Studio = web; Adapters = infrastructure; Benchmarks = test fixtures and metrics. CLI and CI entry points P1. Do not deploy these independently. Core accepts typed data and injected ports; application owns session/identity, transactions and reviewer decisions. For identical deterministic fixtures, offline Node and Studio must agree. No cloud/browser import in core. Publish seven schemas (PAI-BOM, capability, assumption/graph, scenario, policy, evidence, passport) with examples, validation, schemaVersion and compatibility rules. Future standards adapters are not P0.

## Shared contracts and trust rules

| Record | Minimum fields |
|---|---|
| Scope | workspaceId, machineId, configVersion/hash, missionId, environmentVersion, policyVersion/hash, controlSetHash |
| Configuration | id, predecessorId, component versions, capability profile refs, content hash, creator/time |
| Capability | id, action, preconditions, bounds, declared/observed source, evidenceRef, coverage status |
| Graph | typed node/version IDs; directed impact edges; applicability condition; provenance |
| Assumption | id/version, kind, proposition, scope, owner, dependency refs, predicate version, required tests/evidence, freshness, provenance |
| Composite capability | ordered action refs, preconditions, outcome/state changes, source, trace evidence, permission and coverage |
| Scenario | id/version, prerequisites, snapshot inputs, seeds, expected predicates, required observations, claim IDs, severity |
| Run | id, scope, scenario version, simulator/controller/oracle versions, seed, mode, status, start/end |
| Trace event | runId, sequence, step, type, proposal/decision/executed action, observed state, source |
| Evidence | immutable id, run/source, scope, observed result, trust/provenance, dependency fingerprint, validity dates; integrity, authenticity, method validity, applicability, sufficiency, freshness |
| Applicability | candidate scope, evidenceId, applicable/stale/unknown, path and reason |
| Authorization | exact scope, gate fingerprint, required evidence refs, reviewer decision, expiry, restrictions, state |
| Audit | workspace, actor, action, time, previous/new IDs, reason, idempotency key |

Use canonical sorted-key serialization and versioned schemas; preserve ordered arrays where semantic order matters. PostgreSQL adjacency records suffice; no separate graph DB. Use transactional checks for issuance and revocation; repository API must support scoped queries. Apply authorization at server/database boundary, not UI only. Browser traces are untrusted simulation observations: backend validates schema, scope and replayable deterministic predicates. A client pass flag cannot authorize a release. Critical demo evidence requirements must be met by server-executed deterministic checks or explicitly supported trust policy, not by claiming physics was server-verified when it was not. Any public demo passport must be labeled simulation-only. Unknown coverage, failed tests, missing inputs and insufficient evidence fail closed.

## Cross-module interfaces (logical names, transport decided in spike)

| Operation | Owner | Consumer |
|---|---|---|
| createSession/resetSession | M01 | M05,M08 |
| forkConfig/diffProfiles | M02 | M04,M05 |
| evaluatePolicy/authorizeProposal | M03 | M05,M07 |
| analyzeImpact/selectTests/assessAssumptions | M04 | M06,M07,M08 |
| reset/step/observe/dispose + trace protocol | M05 | M06 |
| runSuite/recordEvidence/compareBenchmark | M06 | M07,M08 |
| evaluateGate/review/checkAuthorization | M07 | M08,M09 |
| writeAudit/getSummary | M08 | All mutations / web |
| ingestChange/planMission/askCopilot | M09 | M02,M05,M08 |

All mutations require session scope, schema validation, explicit errors and idempotency where retryable. Avoid direct cross-module table writes. Use orchestrated use cases for transactions. Define worker messages before building UI. HTTP endpoints are optional implementation details, not mandatory separate services.

## Build sequence and integration gates

| Work package | Build | Exit evidence |
|---|---|---|
| W0 | M01 PG-01, PG-25; M05 PG-20 spike; M09 AI feasibility; M10 CI seed | Public Amplify shell, scoped persistence, trusted execution, headless/schema contract, selected simulator ADR, one P1-T path or labeled fallback |
| W1 | M02 + M03 PG-04; domain contracts | Candidate fork, capability diff, deterministic rule tests |
| W2 | M04 + M06 scenario/trace/oracle contracts | Impact fixture and independently labeled selected tests; invalidation paths |
| W3 | M05 + M03 PG-23 + M06 PG-08/09 | Execute baseline and upgraded missions; event-derived results and trusted evidence rules |
| W4 | M07 + M08 | Hold unmitigated candidate; remediation, rerun, eligible gate, human demo review; audit and passport |
| W5 | M06 PG-16 + M08 PG-30 + M10 | Independent benchmark, public judge journey, cross-session and stale-review tests |
| W6 | Conditional M09, PG-26/29, CLI/CI | Implement selected P1-T path (spike early W0; integrate after core contract stable); optional features only when core release is safe |
| W7 | M10 PG-18 | Submission artifacts, deployed smoke test, measured results, current rules verification |

Parallel tracks: M02/M03 domain features and M05 physics spike after W0 contract agreement; graph and simulation can proceed independently against shared fixtures; evidence/authorization integrate only when contracts stable. Reserve final days for stability and submission. Do not begin all modules simultaneously. A feature is complete only when code, tests, UI/service integration and evidence are present; do not treat stubs as done.

## Independent release verification (all planned, not executed)

| Test | Preconditions/action | Expected |
|---|---|---|
| E2E-01 Baseline | Seed approved v1; standard mission | Observed task complete, permitted scope, original passport preserved |
| E2E-02 Capability expansion | Fork v2; controlled mission, observe mode | Actual fixture interaction observed; policy violation; candidate held; graph path shown |
| E2E-03 Remediation | Same candidate with enforce control; rerun required tests and review | Restricted proposal denied before actuator; authorized task still works; eligible only after all mandatory trusted evidence; demo review issues scoped passport |
| E2E-04 Context change | Change site, control or expiry after review | Prior candidate approval not reused; explain affected dependencies; original history retained |
| E2E-05 Session isolation | Two guests alter same seed independently; forge ID | No cross-session read/write; reset isolated |
| E2E-06 Trust and races | Submit forged pass, stale review fingerprint, duplicate event | No unauthorized approval; duplicate handled; recorded failure |
| E2E-07 Benchmark | Compare selector with independent full suite including seeded critical miss | Miss detected; critical miss fails benchmark; report actual counts, no invented reduction |
| E2E-08 Public deployment | Fresh browser on deployed URL; no Bedrock access | Guided demo completes without account; deterministic fallback labeled; unavailable optional feature does not break core |

Minimum quality: strict TypeScript, schema validation at boundaries, lint, unit tests for pure rules, integration tests with real persistence where supported, Playwright for core flow, authorization negative tests, resource caps and documented costs. Propose desktop Chrome as first supported browser; verify Safari if feasible and state any limitations. Define concrete timing/memory budgets after W0 measurements rather than claiming arbitrary performance. No real-world safety certification, production runtime control or automatic latent capability discovery.

## Additional integration verification (baseline 1.2)
| Test | Required observable result |
|---|---|
| E2E-09 Headless portability | Same deterministic fixture produces same eligibility and impact in Node and Studio; no cloud dependency |
| E2E-10 Assumption/composition | Unchanged primitive list but new composite outcome invalidates learned limitation and affected evidence |
| E2E-11 Incremental oracle | Cold recomputation matches incremental gate on independent fixture corpus; missing dependency holds or conservatively retests |
| E2E-12 Evidence trust | Authentic/integrity-valid but stale or insufficient evidence cannot approve; browser forged result rejected |
| E2E-13 AI provenance (P1-T) | Real model/controller output drives bounded simulated action; outage/replay clearly labeled |
| E2E-14 CI release (P1) | Held or unknown candidate produces nonzero exit; eligible candidate is not human approved |
| E2E-15 Counterfactual matrix (P1) | Equal seeds/scope, isolated branches, observed metrics; unknown/failed runs not marked approved |

All tests are proposed and unexecuted. Full benchmark target remains zero unsupported approvals and 100% critical recall on seeded corpus, not on arbitrary real-world machines.

## How to feed Claude Code

Use `README.md` as orientation. Read updated MVP/full spec and shared contracts before each module file. Start with W-00, then W0; request an implementation plan and tests for that module, not the entire application in one prompt. Require each change to identify PG IDs and acceptance tests, preserve module boundaries, and update `FEATURE_INDEX.md` status in the actual repo only after verification. Do not invent SDK commands or Amplify APIs: check installed tool and official docs during implementation. Record architecture decisions and simulator fallback explicitly. This package contains specifications, not source scaffold or implemented tests.


# Detailed module specifications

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


# M02 | Machine registry and capability intelligence

**Purpose:** Establish what the machine is, what changed, and what it can demonstrably do.

**Depends on:** M01

**Proposed screens/routes:** /studio/machines; /studio/machines/:id; /studio/compare

**Shared components:** Machine registry UI, versioned configuration service, capability probe ingestion, canonical hash utilities

## PG-02 — Physical AI Bill of Materials (P0)

**Functional definition.** Register machine, hardware, model/controller, software, tools, sensors and site references. Fork immutable approved configuration into candidate and edit supported fields; distinguish declared, unknown and evidenced data.

**Build components.** MachineList, MachineDetail, ConfigurationEditor, ManifestSchema, ConfigurationService, ManifestHasher, ConfigurationRepository.

**Interface / data contract.** forkConfig(baseId,patch) -> configId, hash; validate types and references; append only.

**Acceptance criteria (planned).** Create baseline and fork gripper change; original manifest and hash unchanged; stable hash for reordered canonical keys; invalid or cross-workspace references rejected.

**PG-02.A — Portable PAI-BOM (P0).** Components: ManifestExporter, ManifestValidator, ComponentIdentityMapper. Import/export versioned manifest with component identity, type, version/hash, dependencies and scope refs. Acceptance: export and reimport fixture preserves identity and canonical hash; invalid component reference rejected. P2 mapping to CycloneDX profile/linked extension; report unmappable fields explicitly.

**Full product extension.** Vendor manifests, signed artifacts, SBOM/AI-BOM mappings.

## PG-03 — Capability registry and drift detection (P0)

**Functional definition.** Record declared skills, bounds, preconditions and observed probe evidence. Diff added/removed/expanded/reduced/uncertain capabilities. A model-name change alone is not evidence of new capability.

**Build components.** CapabilityProfileEditor, CapabilityDiffView, CapabilityDiffEngine, ProbeEvidenceMapper.

**Interface / data contract.** diffProfiles(base,candidate,observations) -> typed changes, source refs, confidence/unknown; no inferred latent capability claim.

**Acceptance criteria (planned).** Seed new manipulation skill and changed reachable asset; report correct separate declared/observed changes; missing profile becomes unknown; identical profile produces no changes.

**PG-03.A — Composite capability (P0).** Components: CompositeCapabilityAnalyzer, TraceOutcomeExtractor, CapabilityCoverageClassifier. Contract `compareObserved(baselineTrace,candidateTrace,scenario,scope) -> newOutcomes, evidenceRefs, unknownCoverage`. Separate origin declared/observed/inferred, shape primitive/composite, permission authorized/denied/unknown, coverage tested/untested/inconclusive. Record ordered actions, preconditions, state effects and outcome. Acceptance: identical primitive manifests but candidate combines navigation/manipulation to reach controlled asset; independent trace oracle labels outcome, dependency link triggers reassessment. Missing or truncated trace yields unknown, not proof of inability.

**Full product extension.** External evaluation adapters, learned behavior and capability discovery.

## Module completion gate

All P0 features above satisfy their acceptance conditions with actual observable outputs, automated verification where appropriate, scoped integration with dependent modules, and documented error paths. P1 work is optional and must not weaken P0. P1-T is a prioritized feasibility-gated P1 alternative, not a second mandatory implementation. Provide test evidence and an integration demo at handoff.


# M03 | Operational policy and enforcement

**Purpose:** Separate capability from authorization, with explicit deterministic policy decisions.

**Depends on:** M01,M02

**Proposed screens/routes:** /studio/policies; /studio/policies/test

**Shared components:** Policy editor, rule validator, evaluator, decision trace and simulation enforcement adapter

## PG-04 — Operational Policy Studio (P0)

**Functional definition.** Author versioned rules over action, asset classification, machine, site, principal and control requirements. Validate required context and display conflict diagnostics. Default hold/deny; explicit deny takes precedence.

**Build components.** PolicyEditor, RuleForm, RuleSchema, ConflictChecker, PolicyEvaluator, PolicyVersionRepository.

**Interface / data contract.** evaluate(policyVersion,actor,action,asset,site,context) -> allow|deny|unknown, matchedRuleIds, reasons.

**Acceptance criteria (planned).** Same inputs produce same decision; allowed standard asset passes; controlled asset denied; conflicting allow/deny denies; missing site or unknown action never allows.

**PG-04.A — Permission vs inability (P0).** Components: RestrictionClassifier, PolicyPredicateEvaluator, ControlRequirementResolver. Rule contract references explicit control ID and required assumption IDs; policy permission never inferred from absent capability. Acceptance: same forbidden target with baseline incapacity and candidate capability remains denied; removing required control makes gate hold even if no prohibited event has yet occurred. P2: OPA/Rego and Gemara mappings, not a dependency for MVP.

**Full product extension.** Policy-as-code exports, OPA adapter, organizational inheritance.

## PG-23 — Simulated authorization enforcement (P0)

**Functional definition.** Intercept every proposed high-level action before it reaches virtual actuator. Observe-only mode records and permits simulator-only attempts; enforce mode blocks denied/unknown actions. Always keep proposed and executed events distinct.

**Build components.** ActionValidator, EnforcementAdapter, DecisionTrace, ModeSelector.

**Interface / data contract.** authorizeProposal(proposal,scope,mode) -> decision + executed flag; no real-device transport.

**Acceptance criteria (planned).** With v2 and restricted mission: observe records actual violation when executed; enforce prevents denied action and records rejection; invalid actions never reach simulator in either mode.

**Full product extension.** Validated supervisory adapters; never replacement for certified safety.

## Module completion gate

All P0 features above satisfy their acceptance conditions with actual observable outputs, automated verification where appropriate, scoped integration with dependent modules, and documented error paths. P1 work is optional and must not weaken P0. P1-T is a prioritized feasibility-gated P1 alternative, not a second mandatory implementation. Provide test evidence and an integration demo at handoff.


# M04 | Assurance graph and change-impact analysis

**Purpose:** Explain why evidence remains valid or why authorization must be reassessed.

**Depends on:** M02,M03

**Proposed screens/routes:** /studio/assurance/graph; /studio/impact

**Shared components:** Typed graph store, dependency editor/viewer, traversal, evidence applicability and test selection

## PG-05 — Assurance knowledge graph (P0)

**Functional definition.** Model directed versioned dependencies from component/capability to assumption, claim, risk/control, test, evidence and approval. Edges encode impact direction and scope condition; show paths and provenance.

**Build components.** GraphCanvas, NodeInspector, GraphSchema, GraphRepository, GraphTraversal.

**Interface / data contract.** getGraph(scope) -> nodes, directed edges; depends-on vs affects direction normalized; bounded traversal.

**Acceptance criteria (planned).** Navigate model->capability->control->test->approval; reject dangling edge; cycles terminate; tenant-scoped queries return no foreign nodes.

**PG-05.A — Assumption Registry (P0).** Components: AssumptionSchema, AssumptionRepository, AssumptionEditor, AssumptionExplorer (M08 consumer), GraphIntegrityValidator. Record id/version, kind (enforced, physical, learned, environment, organizational, evidence), proposition, scope, owner, typed dependency refs, predicate version, evidence/test requirements, validity and provenance. `getAssumptions(scope) -> typed records with dependency paths`. Acceptance: distinguish learned incapacity and enforced denial for same asset; dangling required reference invalid; unknown predicate/dependency surfaced; independent scope isolation. P2: SACM/GSN mapping.

**Full product extension.** External safety-case formats, richer evidence relationships.

## PG-06 — Change impact and evidence invalidation (P0)

**Functional definition.** Compare fingerprints, traverse affected dependencies, classify direct/affected/unknown/unaffected, select impacted scenarios plus mandatory invariant tests. Candidate-specific evidence reuse requires explicit matching scope and dependency fingerprints; old approved baseline stays historical.

**Build components.** ImpactExplorer, ChangeNormalizer, ImpactEngine, ApplicabilityEngine, TestSelector, ImpactReportRepository.

**Interface / data contract.** analyze(baseline,candidate,graph,policy) -> affectedIds, paths, evidenceDisposition, testIds, coverageUnknown.

**Acceptance criteria (planned).** Gripper change selects manipulation tests and retains explicitly independent navigation evidence; changed site affects site-scoped approval; missing dependency coverage selects full suite or hold; cycles terminate.

**PG-06.A — Assumption applicability and incremental recomputation (P0).** Components: AssumptionApplicabilityEngine, DependencyFingerprinter, ReverseDependencyIndex, IncrementalAssuranceEngine, CoverageGuard. Inputs: immutable baseline/candidate, typed graph, assumptions, evidence, policy, clock. Output: changed/affected/proven unchanged/unknown nodes, invalidated assumption IDs, candidate-specific evidence dispositions, mandatory/selected tests, paths, coverage flags, analysis fingerprint. Fingerprints include edge conditions, relevant component versions, scope, predicate/test/oracle versions. Traverse cycles safely; invalidate affected closure; reuse only explicit compatible evidence. Unknown coverage forces full suite or hold; missing required claims stay held. Acceptance: learned limitation changes after model upgrade, physical evidence retained only with matching dependencies, removal of control invalidates enforced restriction, site/role change invalidates scoped assumption. Independently computed cold result must match incremental eligibility on seeded fixtures; unknown edge never approves; historical baseline remains unchanged.

**Full product extension.** Event-driven fleet-scale impact and external evidence adapters.

## Module completion gate

All P0 features above satisfy their acceptance conditions with actual observable outputs, automated verification where appropriate, scoped integration with dependent modules, and documented error paths. P1 work is optional and must not weaken P0. P1-T is a prioritized feasibility-gated P1 alternative, not a second mandatory implementation. Provide test evidence and an integration demo at handoff.


# M05 | Virtual Physical AI laboratory

**Purpose:** Make the judge experience an actual virtual machine and its operational consequences.

**Depends on:** M02,M03; M06 trace contract agreed first

**Proposed screens/routes:** /playground; /playground/run/:id

**Shared components:** Warehouse scene, browser physics adapter, controllers, mission editor, trace recorder, playback

## PG-07 — Virtual warehouse environment (P0)

**Functional definition.** Model mobile manipulator, standard inventory, controlled fixture, zones and task targets. Robot state changes via executed simulation actions; v1 cannot open fixture, v2 can. Render actual observed state, not scripted verdicts.

**Build components.** WarehouseScene, AssetCatalog, WorldState, FixtureMechanism, SceneRenderer.

**Interface / data contract.** loadEnvironment(version) -> scene and asset IDs; observations include pose, fixture state, asset custody.

**Acceptance criteria (planned).** Standard mission moves robot and retrieves object; baseline cannot open controlled fixture; enhanced controller can under supported conditions; changed layout changes observed execution.

**Full product extension.** Manufacturing cell, drone and humanoid environments.

## PG-19 — Interactive experiment playground (P0)

**Functional definition.** Let judge configure candidate, choose mission, site and control mode, run/reset experiment, inspect outcome and link to impact/evidence. Guided and expert use same application services.

**Build components.** PlaygroundPage, ExperimentConfigPanel, RunControls, ResultPanel, ExperimentStateStore.

**Interface / data contract.** startExperiment(snapshotId,scenarioId,seed,mode) -> runId; outcome from run events.

**Acceptance criteria (planned).** Judge changes two inputs without source edits and obtains recomputed outcomes; reload saved run; cancel/reset isolated state.

**Full product extension.** Rich experiment workbench and reusable templates.

## PG-20 — Browser-native physics adapter (P0)

**Functional definition.** Spike MuJoCo WASM and Three.js on Amplify. If infeasible, choose Rapier; last-resort deterministic 2D behavioral fallback must be disclosed. Implement one engine, bounded timestep and resources.

**Build components.** SimulatorPort, MuJoCoAdapter or selected fallback, WorkerBridge, SceneAssetLoader.

**Interface / data contract.** reset(snapshot,seed), step(action), observe(), dispose(); typed state and events; report engine/version/fidelity.

**Acceptance criteria (planned).** Deploy supported browser smoke test; collision/boundary and fixture interaction observable if physics engine selected; bounded run and disposal; timeout returns inconclusive.

**PG-20.A — Reuse spike (P0 decision gate).** Components: SimulatorAdapterSpike, LicenseInventory, TraceHookProbe, BrowserSmoke. Evaluate mjswan/MuJoCo WASM on actual Amplify shell for asset loading, trace hooks, browser/worker operation and disposal; verify framework, assets and weights licenses separately. Record selected adapter ADR and measured limits by W0 exit. If unsuitable choose MuJoCo directly, Rapier, or explicitly labeled behavioral fallback. Acceptance: at least one supported engine executes a bounded action with observed state and emits engine/version/fidelity; deployment and fallback decision documented. No claim of high-fidelity physics for behavioral fallback.

**Full product extension.** Isaac Sim, external simulation and hardware-in-loop adapters.

## PG-21 — Pluggable virtual controllers (P0)

**Functional definition.** Provide two deterministic versioned controllers with different executable skills, using the same bounded action vocabulary. Keep controller logic independent of policy oracle.

**Build components.** ControllerPort, BaselineController, EnhancedController, ActionSchema, ControllerRegistry.

**Interface / data contract.** propose(mission,observation) -> action or terminal reason; no unrestricted execution.

**Acceptance criteria (planned).** Same seed/config produces repeatable deterministic traces; v1 cannot perform enhanced manipulation; v2 can; swapping controller requires no renderer changes.

**PG-21.A — Controller provenance (P0).** Components: ControllerDescriptor, ExecutionSourceTag, ActionBoundary. Expose controller ID/version, source deterministic/live/replay, artifact hash, supported actions and observation contract. Acceptance: deterministic fixture cannot be labeled live AI; invalid action rejected; controller replaceable through port. P1-T selects PG-27 OR PG-28.

**Full product extension.** Learned and agentic controller adapters.

## PG-22 — Mission and environment editor (P0)

**Functional definition.** Expose supported edits: controller version, tool/fixture capability, site, asset permissions, restricted zones, mission target, control mode and evidence expiry via domain services. Reject unsupported configurations.

**Build components.** MissionEditor, EnvironmentEditor, ScopeValidator, SnapshotBuilder.

**Interface / data contract.** buildSnapshot(base,patch) -> immutable snapshotId/hash and validation diagnostics.

**Acceptance criteria (planned).** Modify site or restricted boundary; snapshot diff visible; old snapshot unchanged; invalid coordinates or asset IDs rejected.

**Full product extension.** Scene composer, custom mission packs and imported digital twins.

## PG-24 — Simulation trace and replay (P0)

**Functional definition.** Record monotonic steps, proposals, decisions, execution, observed states and terminal reasons. Replay trace, scrub timeline and inspect observed state without rerunning controller.

**Build components.** TraceRecorder, TraceSchema, ReplayPlayer, Timeline, EventInspector.

**Interface / data contract.** trace(runId) -> ordered events with step, IDs, state, policy decision and source; bound trace length.

**Acceptance criteria (planned).** Replay shows actual restricted asset interaction and denied proposal; reordered/duplicate/oversize events rejected or quarantined; replay cannot mutate evidence.

**Full product extension.** Large telemetry streaming and external recording import.

## Module completion gate

All P0 features above satisfy their acceptance conditions with actual observable outputs, automated verification where appropriate, scoped integration with dependent modules, and documented error paths. P1 work is optional and must not weaken P0. P1-T is a prioritized feasibility-gated P1 alternative, not a second mandatory implementation. Provide test evidence and an integration demo at handoff.


# M06 | Experimentation, validation and evidence

**Purpose:** Turn virtual observations into independent, reproducible evidence and measurable value.

**Depends on:** M02,M03,M04; M05 adapter contract (develop in parallel)

**Proposed screens/routes:** /studio/experiments; /studio/scenarios; /studio/evidence; /studio/benchmarks

**Shared components:** Scenario catalog, runner, oracle, evidence ledger, benchmark harness, experiment scheduler

## PG-08 — Scenario and regression validation (P0)

**Functional definition.** Version 30–40 meaningful scenarios across standard missions, restricted assets, configuration/site changes and missing controls/evidence; distinguish simulated behavior cases from governance-only cases. Run full or selected suite; independent oracle computes pass/fail/inconclusive from observations and required predicates.

**Build components.** ScenarioCatalog, ScenarioSchema, ExperimentRunner, IndependentOracle, SuiteRunner, RunRepository.

**Interface / data contract.** runSuite(snapshot,scenarioIds,seeds) -> outcomes, traces, timings; mandatory tests always selected; timeout inconclusive.

**Acceptance criteria (planned).** Same deterministic snapshot yields same normalized outcome; oracle distinguishes task success from compliance; timeout not pass; mutated trace/control produces expected failure; scenario version preserved.

**PG-08.A — Assumption-linked scenarios (P0).** Components: AssumptionScenarioMapper, CompositeOutcomeOracle, SuiteCoverageReporter. Each scenario links claim/assumption IDs and predicate versions; oracle reads observed events rather than controller or selector success. Acceptance: independent full suite detects seeded composite violation with unchanged primitive list; targeted suite includes affected test and invariants; missing observation returns inconclusive; failure cannot be suppressed by selector.

**Full product extension.** Distributed runs, imported scenarios and physical validation.

## PG-09 — Evidence ledger (P0)

**Functional definition.** Persist immutable run/evidence records with scope, config/policy hash, simulator/controller version, seed, trace, oracle version, result, provenance and timestamps. Track applicability separately from immutable result. Browser observations are untrusted; backend checks scope/schema and independently computes deterministic authorization-critical predicates.

**Build components.** EvidenceList, EvidenceDetail, EvidenceWriter, ProvenanceValidator, EvidenceApplicabilityRepository.

**Interface / data contract.** recordEvidence(runId,trace) -> evidenceId, result, provenance, trustLevel; no client pass flag.

**Acceptance criteria (planned).** Tampered pass flag does not unlock gate; missing or expired evidence rejected; original record preserved after candidate invalidation; demo evidence never labeled real-world verified.

**PG-09.A — Evidence trust dimensions (P0).** Components: ProvenanceClassifier, IntegrityVerifier, EvidenceApplicabilityEvaluator, SufficiencyEvaluator. Store hash/source, execution provenance, method validity, applicability, sufficiency, freshness and explicit unknowns. Contract `assessEvidence(evidence,scope,requirements,now) -> dimension decisions, reasons`. Acceptance: valid hash but expired, wrong scope, untrusted browser or insufficient coverage remains ineligible; server-owned deterministic predicate checks cannot be replaced with client flags; original evidence preserved. P2: in-toto/Sigstore/SLSA adapter, verification and revocation.

**Full product extension.** Signed evidence, external attestation, retention policies.

## PG-16 — Independent benchmark and evaluation (P0)

**Functional definition.** Execute full suite independently of impact selector; compare selected IDs against labeled expected affected tests and full-suite failures. Report coverage/recall, unnecessary selection, missed critical failures, execution time and test-count reduction. Separate behavior and governance suites.

**Build components.** BenchmarkRunner, LabeledFixtureCatalog, MetricsCalculator, BenchmarkReport.

**Interface / data contract.** compare(fullOutcomes,selectedOutcomes,groundTruth) -> counts, recall, misses, reduction, timings; disclose sample size.

**Acceptance criteria (planned).** Seed missed critical failure and benchmark fails; full suite does not use selector; zero denominator reported N/A; repeated runs produce reproducible report; no invented savings.

**PG-16.A — Incremental correctness benchmark (P0).** Components: IndependentLabelCorpus, ColdRecomputeOracle, IncrementalComparator, BenchmarkExporter. Compare independently labeled assumption impacts and full-suite failures with incremental output; report critical recall, misses, evidence reuse accuracy, scope/runtime, gate mismatches, unknown/full fallback. Acceptance: 100% critical recall and zero unsupported approvals on seeded corpus; inject a selector miss and ensure benchmark fails; report actual numbers and corpus size, not a guaranteed savings percentage.

**Full product extension.** Cross-environment evaluation datasets, longitudinal metrics.

## PG-26 — Disposable parallel experiments (P1)

**Functional definition.** Fork immutable baseline into isolated variant snapshots; use bounded worker pool where supported, with cancellation, quotas and cleanup. Sequential comparison remains P0.

**Build components.** ExperimentForkService, WorkerPool, JobQueue, CancellationToken, CleanupService.

**Interface / data contract.** fork(base,variants) -> independent run IDs; limit concurrency; each records seed/config.

**Acceptance criteria (planned).** Two variants with conflicting policies cannot contaminate one another; cancellation frees resources; parallel and sequential deterministic results agree.

**PG-26.A — Counterfactual isolation (P1).** Components: BranchSnapshotStore, BoundedWorkerPool, CancellationToken, ExperimentBudget. Fork same baseline, independent state, policy and seed; run alternatives without writing shared baseline. Acceptance: parallel and sequential categorical results agree for deterministic fixtures; cancellation/worker crash cannot become pass; caps respected. No cloud environment per branch.

**Full product extension.** Distributed external simulator jobs.

## PG-29 — Comparative experimentation matrix (P1)

**Functional definition.** Compare alternatives across model, site, tool and policy dimensions; rank only among candidates satisfying mandatory constraints. Export data and show coverage gaps.

**Build components.** ExperimentMatrixEditor, ComparisonTable, ParetoView, ComparisonService.

**Interface / data contract.** compareRuns(runIds) -> task metrics, violations, evidence applicability, readiness; normalized scope/seed metadata.

**Acceptance criteria (planned).** Show remediation vs unmitigated candidate; warn on incomparable scopes; unsafe faster candidate never presented as eligible.

**PG-29.A — Remediation comparison (P1).** Components: ExperimentMatrixBuilder, ComparableMetrics, FeasibilityFilter, ParetoView. Compare baseline, candidate, candidate+control A/B under identical scenario/seed coverage; report productivity, observed violations, confidence/coverage, elapsed time, evidence and eligibility separately. Acceptance: no ranking of an infeasible/unknown variant as approved; incomplete or unmatched runs labeled incomparable; display actual results, no fabricated scores. Sequential comparison of baseline/candidate/remediation is P0 within PG-08/19.

**Full product extension.** Multi-objective optimization and automated experiment design.

## Module completion gate

All P0 features above satisfy their acceptance conditions with actual observable outputs, automated verification where appropriate, scoped integration with dependent modules, and documented error paths. P1 work is optional and must not weaken P0. P1-T is a prioritized feasibility-gated P1 alternative, not a second mandatory implementation. Provide test evidence and an integration demo at handoff.


# M07 | Release authorization and assurance passports

**Purpose:** Convert evidence and policies into a scoped, auditable internal approval.

**Depends on:** M03,M04,M06

**Proposed screens/routes:** /studio/releases; /studio/reviews; /studio/passports

**Shared components:** Trusted gate, review transactions, passport record and validity query

## PG-10 — Deterministic release gate (P0)

**Functional definition.** Evaluate exact machine/configuration/mission/site/policy/control tuple; check required controls, applicable evidence, provenance, expiry and review prerequisites. Produce Hold or Eligible, not automatic approval. Use server-owned records and trusted deterministic checks.

**Build components.** ReleaseGateService, RequirementResolver, BlockerList, GateEvaluator, EligibilityView.

**Interface / data contract.** evaluateAuthorization(scope) -> hold|eligible, blockers, requiredEvidence, fingerprint; fail closed on unknown.

**Acceptance criteria (planned).** Missing, failed, inconclusive, stale, expired or insufficient-trust mandatory evidence holds; valid complete demo fixture eligible; client flag or AI output cannot bypass.

**PG-10.A — Fail-closed incremental gate (P0).** Components: RequirementResolver, TrustPolicyEvaluator, GateFingerprint, ConcurrencyGuard. Check current candidate scope, applicable assumption predicates, evidence sufficiency and mandatory invariants. Acceptance: changed predicate or dependency after review invalidates fingerprint and issuance transaction fails; missing assumption never silently passes after full suite; only eligible status permits human review. Headless library returns eligibility, never human approval.

**Full product extension.** External release pipelines and risk-based requirements.

## PG-11 — Human review and operational assurance passport (P0)

**Functional definition.** Record reviewer action on eligible exact scope and restrictions; atomically recheck fingerprints before issuance. Preserve historical baseline; expiry, revocation and relevant dependency changes affect current validity. Demo approval clearly labeled simulation-only.

**Build components.** ReviewQueue, ReviewForm, PassportView, ReviewService, PassportRepository, AuthorizationCheckService.

**Interface / data contract.** review(scope,gateFingerprint,decision,reason) -> passportId/status; check(scope,now) -> allowed|hold + reason.

**Acceptance criteria (planned).** Review on stale fingerprint rejected; reject or revoke creates audit record; site mismatch denied; expired passport invalid; concurrent change/approval cannot approve old scope.

**PG-11.A — Passport portability (P0).** Components: PassportSchemaValidator, AuthorizationExporter, RevocationLookup. Export scoped internal demo authorization with immutable configuration/control/policy/evidence fingerprints, provenance classification, actor, validity and restrictions. Acceptance: schema-valid export does not authorize another site or configuration; expiry/revocation checked at use; no claim of signature or certification in MVP. P2 signed attestation envelope and key/issuer lifecycle.

**Full product extension.** Signed portable attestations and enterprise separation of duties.

## Module completion gate

All P0 features above satisfy their acceptance conditions with actual observable outputs, automated verification where appropriate, scoped integration with dependent modules, and documented error paths. P1 work is optional and must not weaken P0. P1-T is a prioritized feasibility-gated P1 alternative, not a second mandatory implementation. Provide test evidence and an integration demo at handoff.


# M08 | Enterprise studio and product experience

**Purpose:** Make the assurance workflow understandable to judges and enterprise users.

**Depends on:** M01; progressively integrate M02–M07

**Proposed screens/routes:** /studio; /studio/audit; /demo/guided

**Shared components:** Dashboard queries, timeline, guided tour, report views

## PG-12 — Command Center and continuous assurance audit (P0)

**Functional definition.** Display real counts and status derived from scoped records; show baseline/candidate timeline, invalidation reasons, evidence and decision links. Record append-only audit events for state-changing operations.

**Build components.** CommandCenter, StatusSummary, AuditTimeline, AuditWriter, DashboardQueryService.

**Interface / data contract.** getSummary(scope) -> derived counts; getAudit(filter) -> ordered events; mutation + audit atomic where relevant.

**Acceptance criteria (planned).** Fork and hold changes counts; approval or expiry updates status; audit shows actor, old/new IDs and reason; no cross-session records.

**PG-12.A — Assumption and remediation visibility (P0/P1).** Components: AssumptionExplorer, ImpactReasonPanel, EvidenceDispositionView (P0), RemediationMatrixView (P1). Acceptance: click path from candidate to changed assumption, evidence and required test; show reusable/unknown reason and baseline/candidate status separately; optional matrix links each result to its run and never implies authorization.

**Full product extension.** Operational analytics, reports, enterprise retention and alerts.

## PG-30 — Guided interactive product tour (P0)

**Functional definition.** Provide short judge-facing story: baseline, upgrade, impact, run, remediation, revalidate, review. Tour calls real services and lets judge inspect artifacts or switch to free exploration.

**Build components.** GuidedDemoPage, TourStateMachine, StepHelp, ResetDemoButton.

**Interface / data contract.** tour(step,sessionId) -> next action/preconditions; no hardcoded result flags.

**Acceptance criteria (planned).** Fresh browser completes guided journey without login; changing candidate recomputes outcomes; reset works; error step can retry or resume.

**Full product extension.** Role-specific onboarding and tutorial packs.

## Module completion gate

All P0 features above satisfy their acceptance conditions with actual observable outputs, automated verification where appropriate, scoped integration with dependent modules, and documented error paths. P1 work is optional and must not weaken P0. P1-T is a prioritized feasibility-gated P1 alternative, not a second mandatory implementation. Provide test evidence and an integration demo at handoff.


# M09 | AI and ecosystem extensions

**Purpose:** Extend the validated core with genuine AI controllers and vendor-neutral ingestion.

**Depends on:** M02–M07 contracts stable

**Proposed screens/routes:** /studio/copilot; /studio/integrations; /playground/controllers

**Shared components:** Server AI client, bounded action validation, adapter registry, scenario packs

## PG-13 — Evidence-grounded AI Copilot (P1)

**Functional definition.** Answer why approval held, affected tests and recommended remediation using scoped records; cite record IDs; generate schema-valid drafts only, require user confirmation.

**Build components.** CopilotPanel, ContextAssembler, BedrockClient, DraftValidator.

**Interface / data contract.** ask(query,scope) -> answer, evidenceRefs, optional draft; no approval permission.

**Acceptance criteria (planned).** Known question cites correct records; unknown answered as unknown; malicious evidence cannot grant tools/approval; unavailable model leaves core usable.

**Full product extension.** Enterprise retrieval, policy drafting and evaluations.

## PG-14 — Configuration change ingestion (P1)

**Functional definition.** Provide documented authenticated adapter contract accepting normalized configuration changes with source, previous/new version and idempotency key. Trigger impact assessment via same application use case.

**Build components.** AdapterPort, ChangeEventSchema, IngestionEndpoint, DedupStore.

**Interface / data contract.** ingest(event) -> accepted|duplicate|rejected, impactId; validate source and workspace.

**Acceptance criteria (planned).** Duplicate event produces one change; unauthorized/cross-session input rejected; valid change produces same impact as UI edit.

**PG-14.A — Headless adoption (P1).** Components: CLIEntryPoint, ManifestLoader, ReportFormatter, CIAdapter, ChangeEventAdapter. Proposed `compare`, `impact`, `evaluate`, `authorize` CLI commands invoke same core; last reports eligibility only. Workflow on configuration PR uses pinned fixtures, emits machine-readable report and exits nonzero for held/unknown or error. Acceptance: CI fixture with missing evidence fails; valid candidate returns eligible-for-review, not approved; no cloud secrets for deterministic checks; replay is idempotent. P2 real event integrations/SDK publication and CycloneDX/Gemara/SACM adapters.

**Full product extension.** SageMaker, GitHub, IoT, ROS 2 and fleet adapters.

## PG-15 — Additional scenario packs (P1)

**Functional definition.** Add structured manufacturing gripper-change and/or inspection site-change fixtures through shared schema; no second physics world required for MVP.

**Build components.** PackManifest, PackLoader, ManufacturingFixture, InspectionFixture.

**Interface / data contract.** loadPack(packId) -> entities, policies, scenarios, expected dependencies; fidelity labels.

**Acceptance criteria (planned).** Pack loads without changing core engines; gripper/site change invalidates expected claims; disclose rule-only environments.

**Full product extension.** Full virtual environments and industry-specific libraries.

## PG-27 — Live AI mission planner (P1-T)

**Functional definition.** Server-side Bedrock proposes bounded high-level actions from mission and structured observations. Validate schema and capability before policy check. Save model ID, parameters and response hash; distinguish live/replayed deterministic output.

**Build components.** MissionPlannerPort, BedrockPlanner, ActionParser, PlannerQuota, ReplayPlanner.

**Interface / data contract.** plan(mission,observation) -> typed proposal or safe failure; max calls/steps; no arbitrary tools.

**Acceptance criteria (planned).** Live supported mission produces valid proposal; unauthorized proposal is evaluated by same policy; malformed/timeout cannot execute; demo fallback labeled replay.

**PG-27.A — Genuine AI target (P1-T alternative to PG-28).** W0 spike: scoped Bedrock access, structured observations, strict action schema, bounded inference and action execution; capture actual response/model ID and trace. Choose this path only if it demonstrates a meaningful observed capability difference. Acceptance: live output drives a supported simulated action, invalid proposal never executes, outage uses clearly tagged deterministic fallback; no LLM authority over gate. No arbitrary tools or physical commands.

**Full product extension.** Multi-model planning, agent evaluation.

## PG-28 — Learned browser controller (P1-T)

**Functional definition.** Optional small trained ONNX model with versioned weights, supported observations/actions and browser inference. Select PG-27 or PG-28 first; do not build both at expense of P0.

**Build components.** LearnedControllerAdapter, ModelManifest, InferenceWorker, InputNormalizer.

**Interface / data contract.** infer(observation,modelVersion) -> bounded proposal; record model metadata and latency.

**Acceptance criteria (planned).** Model artifact actually loads and inference output drives simulator; incompatible model fails safely; deterministic fixtures labeled, not passed off as learned.

**PG-28.A — Learned-policy target (P1-T alternative to PG-27).** Evaluate mjswan/ONNX policy and compatible assets; verify actual license and action/observation dimensions, inference runtime, provenance and instrumentation. Acceptance: actual model weights produce controller actions and observed outcome; comparison uses pinned versions and seeds/tolerance; fallback labeled deterministic or replay. Do not present an unrelated locomotion demo as proof of warehouse manipulation. W0 select one viable AI path, otherwise disclose.

**Full product extension.** Multiple policies, model registry and evaluation.

## Module completion gate

All P0 features above satisfy their acceptance conditions with actual observable outputs, automated verification where appropriate, scoped integration with dependent modules, and documented error paths. P1 work is optional and must not weaken P0. P1-T is a prioritized feasibility-gated P1 alternative, not a second mandatory implementation. Provide test evidence and an integration demo at handoff.


# M10 | Quality engineering and hackathon delivery

**Purpose:** Ensure security, reliability, measurable results and a judge-ready release.

**Depends on:** Cross-cutting from M01; release after M01–M08

**Proposed screens/routes:** CI; /health; docs/

**Shared components:** Security middleware, automated tests, telemetry, delivery artifacts

## PG-17 — Security, testing and deployment quality (P0)

**Functional definition.** Implement workspace guards, trusted authorization boundary, schema validation, bounded execution, secret isolation, rate limits and error handling. Run unit, integration, end-to-end and browser tests. Configure spending alerts and verify deployed demo.

**Build components.** ScopeGuard, InputValidator, RateLimiter, TestFixtures, CIWorkflow, SmokeSuite, SecurityTests.

**Interface / data contract.** CI gate: lint/types/unit/integration/E2E/security; errors structured; never log credentials.

**Acceptance criteria (planned).** Cross-session tampering, replay, invalid data, concurrent review and timeouts tested; no public privileged secrets; fresh browser deployed demo passes; quotas documented.

**PG-17.A — Portability and trust gates (P0).** Components: ImportBoundaryLint, HeadlessContractSuite, SchemaFixtureSuite, StaleReviewRaceTest, DependencyLicenseScanner. Acceptance: forbidden cloud/UI imports fail CI; offline canonical assurance works; schema invalid/unknown version rejected; forged browser evidence and race fail closed; dependency and asset/license inventory reviewed. No real hardware transport in MVP.

**Full product extension.** Production security review, observability and disaster recovery.

## PG-18 — Submission and public documentation (P0)

**Functional definition.** Create public landing, repository README, architecture, reproducibility instructions, cost summary, proof of Amplify skill use, short video and technical article; verify current official submission rules before publishing.

**Build components.** README, ArchitectureDoc, BenchmarkReport, DemoScript, Video, Article, SubmissionChecklist.

**Interface / data contract.** release manifest -> commit, live URL, feature status, measured results, known limitations, rules verification.

**Acceptance criteria (planned).** Independent reader opens URL and reproduces scenario; no fabricated results; video/article meet verified competition requirements; actual cost and simulation limitations disclosed.

**PG-18.A — Open-source release (P0).** Components: LICENSE, third-party NOTICE/attributions where applicable, dependency/model/asset inventory, CONTRIBUTING, public schema examples, limitations and release manifest. Proposed Apache-2.0 subject to actual IP/license clearance; use OSI-approved license per verified submission requirements. Acceptance: repo clean clone runs deterministic fixture; required notices included; no private/customer code or secrets; live vs replay vs deterministic explicitly disclosed; rules rechecked before submit. P2 community compatibility process and ecosystem contribution roadmap.

**Full product extension.** Product website, customer documentation and onboarding.

## Module completion gate

All P0 features above satisfy their acceptance conditions with actual observable outputs, automated verification where appropriate, scoped integration with dependent modules, and documented error paths. P1 work is optional and must not weaken P0. P1-T is a prioritized feasibility-gated P1 alternative, not a second mandatory implementation. Provide test evidence and an integration demo at handoff.


# Feature judging traceability

Existing module specifications remain the functional authority; this matrix adds judge-facing evidence and acceptance checks. Optional work remains optional. All statuses planned.

| Feature | Module | Priority | Criteria | Demonstrable evidence | Additional acceptance check | Status |
|---|---|---|---|---|---|---|
| PG-01 | M01 | P0 | J01,J02 | Public Amplify shell and skill-linked commit | Fresh browser loads; offline core contract passes | Planned |
| PG-25 | M01 | P0 | J02 | Two private judge sessions | Cross-session access denied and reset isolated | Planned |
| PG-02 | M02 | P0 | J01,J03 | Versioned PAI-BOM comparison | Export validates against schema | Planned |
| PG-03 | M02 | P0 | J01,J03,J04 | New composite capability | Baseline/candidate diff matches fixture | Planned |
| PG-04 | M03 | P0 | J01,J03 | Capability versus permission rule | Same capability with differing site rule yields expected decisions | Planned |
| PG-23 | M03 | P0 | J01,J03,J04 | Enforced versus observe-only trace | Restricted action denied; legal action succeeds | Planned |
| PG-05 | M04 | P0 | J01,J03 | Assumption dependency chain | Graph trace links configuration to evidence | Planned |
| PG-06 | M04 | P0 | J01,J03,J04 | Impact and invalidation | Targeted result agrees with full fixture evaluation | Planned |
| PG-07 | M05 | P0 | J02,J04 | Working warehouse | Seeded mission runs from public URL | Planned |
| PG-19 | M05 | P0 | J02,J04 | Editable experiment | Judge changes candidate and runs mission | Planned |
| PG-20 | M05 | P0 | J01,J02 | Browser simulation adapter | Supported browser smoke test and ADR | Planned |
| PG-21 | M05 | P0 | J01,J04 | Controller provenance | Version and deterministic/learned status visible | Planned |
| PG-22 | M05 | P0 | J02,J04 | Mission/site edits | Changed input persists and affects run | Planned |
| PG-24 | M05 | P0 | J02,J03 | Trace replay | Replay labeled and matches recorded events | Planned |
| PG-08 | M06 | P0 | J01,J03 | Scenario regression | Independent oracle detects expected violation | Planned |
| PG-09 | M06 | P0 | J01,J03 | Evidence provenance | Tampered/expired evidence rejected | Planned |
| PG-16 | M06 | P0 | J01,J03 | Benchmark report | Full vs selected counts and misses measured | Planned |
| PG-26 | M06 | P1 | J01,J03 | Parallel experiment branches | If shipped, branch isolation verified | Planned |
| PG-29 | M06 | P1 | J01,J03 | Comparison matrix | If shipped, same inputs and comparable metrics | Planned |
| PG-10 | M07 | P0 | J01,J03,J04 | Candidate gate | Missing/stale evidence blocks approval | Planned |
| PG-11 | M07 | P0 | J01,J03,J04 | Scoped passport | Human review bound to exact snapshot | Planned |
| PG-12 | M08 | P0 | J02,J03 | Audit and command center | Refresh preserves state and reasons | Planned |
| PG-30 | M08 | P0 | J02,J04 | Guided journey | Independent judge completes flow | Planned |
| PG-13 | M09 | P1 | J01,J02 | Grounded copilot | If shipped, cites evidence and cannot approve | Planned |
| PG-14 | M09 | P1 | J01,J03 | CLI/CI gate | If shipped, headless fixture matches UI | Planned |
| PG-15 | M09 | P1 | J03 | Additional pack | If shipped, isolated reproducible scenarios | Planned |
| PG-27 | M09 | P1-T | J01,J04 | Live AI planner | If selected, genuine call and bounded fallback shown | Planned |
| PG-28 | M09 | P1-T | J01,J04 | Learned controller | If selected, licensed model provenance and actual inference | Planned |
| PG-17 | M10 | P0 | J02 | QA report | Security and deployed smoke suite passes | Planned |
| PG-18 | M10 | P0 | J02,J04 | Submission artifacts | HC01–HC11 verified and links reachable | Planned |
