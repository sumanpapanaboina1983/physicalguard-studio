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
