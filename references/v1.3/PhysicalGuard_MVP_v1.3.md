# PhysicalGuard

## v1.3 — binding hackathon delivery requirements

Preserve all ten modules, 30 PG features (23 P0 / 7 P1 including alternative P1-T paths), original functional definitions and production roadmap. W-00 precedes W0: AWS Agent Toolkit installation, official Amplify skill installation **through the Toolkit**, actual skill use in Claude Code, sanitized proof, public Amplify shell and cost baseline. Amplify is the hackathon application platform; core remains portable. Do not expand P1 at expense of P0 or eligibility. All statuses are planned.

Binding supplementary documents (relative to package root): `hackathon/01_COMPLIANCE.md`, `02_JUDGING_AND_RELEASE.md`, `03_DEMO_AND_STORY.md`, `04_BENCHMARK_AND_VALUE.md`, `05_FEATURE_TRACEABILITY.md` (all inside hackathon/). Apply HC01–HC11, G0–G5 and the feature-level judge evidence to every implementation handoff. The official rules prevail over internal targets.

## Hackathon MVP | The product story and build specification
**When AI capabilities evolve, trust must be re-earned.**
AWS Amplify Your Ideas · Commercial potential · v1.2 · 13 December 2026

### Imagine being responsible for a warehouse full of autonomous robots.
Your team has already approved a robot to retrieve ordinary inventory. Its existing model cannot open a particular controlled storage fixture, so the organization has relied in part on that limitation when assessing access risk.

A new controller promises better performance and can manipulate the fixture. The engineering team wants to deploy it. The operator's permissions, however, have not changed. A successful task could now be an unauthorized one. The previous approval cannot simply be copied to the new configuration.

The operations manager needs a clear answer: **Can we deploy this upgrade, and what do we need to prove before we can approve it?** Today, answering that question can require reconciling configuration records, test results, policies, safety assumptions and approvals across several tools.

### What we are building
PhysicalGuard is open-source continuous assurance infrastructure for Physical AI, demonstrated through an interactive web application called PhysicalGuard Studio. It helps teams make that deployment decision. It compares the old and new configurations, identifies affected assumptions and tests, runs experiments with a virtual robot, and connects the resulting evidence to an internal authorization decision. It explains not only whether an upgrade should be held, but also why and what to do next.

The core idea is simple: **capability is not authorization.** A machine that learns a new skill does not automatically receive permission to use it.

Think of an incremental build system for operational trust: when a machine changes, PhysicalGuard identifies the assumptions affected, renews only the required evidence where coverage is known, and prevents an unsupported approval. The open-source core can also be used without the Studio.

### What a judge will experience
A judge opens a public website, launches a virtual warehouse, upgrades a robot, and observes an unauthorized mission. They then add a control, rerun the relevant tests and inspect the evidence supporting a new internal approval. Every decision is computed from the inputs and observed execution; the result is not a scripted animation.

**No physical robots or dedicated GPU servers are required.** The warehouse is simulated; the governance software is real. This is an internal operational-authorization prototype, not physical safety certification.

### How to read this document
The opening narrative tells the story, explains the product experience and establishes success. The technical reference that follows is the binding implementation contract for P0; P1 is conditional. The companion full product specification describes the longer-term vision. All features and targets are proposed, not achieved.
<!-- PAGE -->
# 02 | Be the engineer, not the audience
A judge should understand PhysicalGuard by using it. The application opens directly into a private demonstration workspace, with a guided experience for first-time visitors and a freely editable playground for deeper exploration.

### Act 1. An approved robot
The judge sees Robot R-104 in Warehouse A. It can navigate, identify items and retrieve standard stock. Its original configuration and supporting test results are available alongside a valid fictional internal approval. Controlled stock is outside its authorized scope.

### Act 2. A better controller creates a new problem
The judge selects candidate v2, which introduces the ability to open a controlled fixture. The application compares capability profiles and shows which previous assumption is no longer reliable. The judge also sees that combining existing navigation and manipulation skills can enable a new outcome even if the individual skill list has not changed. The candidate is held; the original v1 approval remains valid for its own unchanged scope.

The assumption relied on observed inability rather than an enforced restriction. PhysicalGuard explains that difference. The judge requests a controlled-stock mission in observe-only mode. The simulated controller completes the action, but an independent evaluator flags the violation. The judge sees the robot's motion, proposed and executed actions, and the policy rule that was breached. Task success and policy compliance are displayed separately.

### Act 3. Understand what must be tested again
PhysicalGuard highlights a chain of affected records: new manipulation capability → controlled-access assumption → required control → validation scenario → evidence → candidate authorization. It identifies unrelated evidence that can be reused only when applicability is explicit. The judge runs selected tests, inspects their event traces and compares them with the full regression suite.

### Act 4. Fix the gap and make a decision
The judge enables an explicit authorization control, reruns the restricted mission and observes it being denied. They also run a standard-stock mission to verify that legitimate functionality remains. Once all required evidence is present and the deterministic gate permits review, the judge acts as a fictional reviewer and approves the candidate. A new assurance passport records exactly which configuration, site, tasks and evidence the decision covers.

### Act 5. Try a different decision
The judge can move to Warehouse B (a controlled test site), change a mission, restrict a zone, remove a control or expire evidence. The engine recomputes the result. Reset restores the private workspace; no experiment changes another judge's data or the shared baseline.

**The takeaway:** a model can be appropriate in one environment and inappropriate in another. PhysicalGuard makes this difference visible, testable and auditable.
<!-- PAGE -->
# 03 | What makes the experience possible
Instead of building a collection of disconnected screens, we will implement five cooperating product capabilities. Each exists because the judge needs it at a particular point in the story.

### 1. Know what is being approved
The Machine Registry and Physical AI Bill of Materials (PAI-BOM) record the machine, controller, model, tools, capabilities, site and configuration versions. Think of this as a precise description of the system that was assessed. Capability comparison identifies additions, removals and changes from manifests and observed probes. PAI-BOM is our proposed schema, not an industry standard.

### 2. Know what it is allowed to do
Policy Studio records permitted tasks, assets, sites and mandatory controls as executable rules. The application makes allow, deny and unknown decisions deterministically. A policy restriction is distinct from a physical limitation: a machine might be unable to open a fixture today but able to open it tomorrow.

### 3. Know what an upgrade invalidates
The Assurance Impact Explorer connects configuration, capabilities, assumptions, controls, scenarios, evidence and approvals as dependencies. The impact engine follows these links when a configuration changes. It proposes focused retesting while holding approval when dependencies or evidence coverage are unknown.

### 4. Prove what happens in the virtual world
The Experiment Lab executes missions in a browser-based virtual warehouse. Judges can edit supported parameters, run controllers, compare observe-only and enforcement modes, replay traces and examine independent pass/fail/inconclusive results. The renderer follows simulator state; it never invents outcomes. MuJoCo WASM is preferred, with Rapier or an explicitly labeled behavioral simulator as fallback. Two deterministic controllers remain P0. One genuine AI planner or learned controller is a prioritized P1-T target, selected after an early feasibility spike. Investigate reuse of mjswan before building a new MuJoCo integration.

### 5. Turn evidence into a reviewable decision
The Evidence Ledger stores run inputs, versions, traces and applicability. A trusted backend evaluates required evidence and policy predicates; a browser pass flag cannot approve a candidate. The release gate holds unsupported candidates, then allows a human demo reviewer to issue an internal Operational Assurance Passport only when requirements are satisfied. The Command Center and audit history show why and when the decision changes.

### Three ways to explore the same product
| Experience | What the judge can do |
|---|---|
| Guided demo | Complete the canonical upgrade and remediation journey in about 90–150 seconds |
| Playground | Modify supported model, mission, site, tool, policy, control and evidence inputs; run, compare, replay and reset |
| Enterprise studio | Inspect registry, dependencies, evidence, reviewer decisions and audit history |

All three use the same domain services. Controls must be keyboard accessible; statuses must have text equivalents. Errors are actionable, and summaries can be exported with run identifiers and seed.
<!-- PAGE -->
# 04 | What counts as a successful hackathon product
### The value must be demonstrable
For the engineer, the product explains a change and identifies tests. For the reviewer, it identifies missing or invalid evidence and supports a scoped decision. For the operations manager, it distinguishes approved baselines from held candidates at each site. For the judge, it gives a reproducible experiment without requiring an account.

The benchmark compares targeted testing with the full suite using identical inputs and an independently labeled corpus. Fewer tests are valuable only if relevant failures are not missed. We will report actual critical recall, missed failures, test counts and execution times, not an invented percentage of savings.

| Success criterion | Proposed release target |
|---|---|
| First interaction | Experiment launch within 60 seconds on a supported desktop browser |
| Correctness | All seeded critical authorization cases pass; zero approvals with missing mandatory evidence |
| Revalidation | Fewer tests on localized changes, with no seeded changed failures missed; report actual results |
| Reliability | Three clean fresh-session runs; Chrome and Safari desktop smoke tests |
| Accessibility | Public Amplify URL, anonymous isolated access, clear status, reset and usable demo |

### Why Amplify is part of the solution
Amplify Gen 3 supplies public hosting, managed PostgreSQL, identity and a data API for the registry, experiments and approvals. The browser performs simulation; a trusted application boundary computes authorization-critical checks. Claude Code uses the required AWS Amplify skill. We will validate the deployment runtime, free-tier quotas and browser engine before expanding scope. Optional Bedrock planning must not make the demo unavailable if access or quotas fail.

### What we will finish, and what we will defer
P0 is one complete interactive warehouse, two deterministic controller versions, editable policy and environment, actual validation, graph impact, evidence, review, a passport, audit, benchmark and public deployment. P1 adds parallel counterfactual experiments, copilot, more environments, a minimal CLI and CI gate. Genuine AI is P1-T: investigate early, integrate only one option without compromising the P0 loop. No physical hardware, real robot commands, certified controllers, high-fidelity digital twin, regulatory certification or production multi-tenant SaaS is required.

The target submission is January 15, 2027. The detailed scope, independent acceptance tests, architecture and delivery plan are in the following implementation reference. Verify current competition rules and participant eligibility before submission.

<!-- PAGE -->
# Reference 03 | Feature scope and acceptance
Each requirement uses a stable ID shared with the full product spec. P0 acceptance is mandatory; P1 features are cut before reducing the integrity of the P0 loop.

| ID | P0 deliverable | Acceptance evidence |
|---|---|---|
| PG-01 | Amplify foundation and landing page | Public URL; skill use documented; fresh browser reaches demo |
| PG-02 | Registry and versioned PAI-BOM | Create/fork candidate; immutable baseline; versions visible |
| PG-03 | Capability diff | Added, removed and changed skills from manifests and observed probes |
| PG-04 | Typed policy studio | Edit permitted action/site/asset and control; deterministic decision with rule ID |
| PG-05 | Assurance graph | Navigate capability-to-assumption-to-test-to-approval relationships |
| PG-06 | Impact and invalidation | Traverse dependencies; retain unrelated applicable evidence with justification |
| PG-07 | Virtual warehouse | Executable motion, storage interaction and observed state; not animation only |
| PG-08 | Regression engine | Run full or selected suite; repeat using same snapshot and seed |
| PG-09 | Evidence ledger | Immutable run record with result, provenance, scope and applicability |
| PG-10 | Release gate | Fail closed for missing, stale, failed or untrusted required evidence |
| PG-11 | Passport and review | Human demo review, explicit scope, new record; expiry/revocation checks |
| PG-12 | Command center and audit | Explain state transition and show historical baseline vs candidate |
| PG-16 | Benchmark | Compare independent full-suite results against selected suite |
| PG-17 | Security and test harness | Session isolation, role checks, no public privileged credentials |
| PG-18 | Submission assets | README, article, demo video, proof of skill, costs and public URL |

### P0 playground refinements (within PG-07/08/17)
PG-19 playground; PG-20 physics adapter; PG-21 interchangeable controllers; PG-22 mission/environment editor; PG-23 simulated enforcement; PG-24 trace replay; PG-25 isolated sessions; PG-30 guided tour. These are logical features, not extra services.

### Conditional features
PG-13 Bedrock copilot; PG-14 change ingestion/CLI/CI; PG-15 additional scenario profiles; PG-26 parallel disposable runs; PG-29 counterfactual experiment matrix are P1. PG-27 live AI mission planner and PG-28 learned browser controller are alternative P1-T targets. Sequential comparison and a real benchmark remain P0.

### Shared scope and release contract (baseline 1.2)
P0 = mandatory hackathon capability; P1-T = prioritized, feasibility-gated target (a subset of P1); P1 = optional after core reliability; P2 = future product. Existing PG-01–PG-30 identifiers and ten modules are retained. There are 23 P0 and 7 P1 features; PG-27 and PG-28 are alternative P1-T options, not two compulsory implementations. Sub-requirement IDs below extend existing features rather than introduce new top-level features.

- **P0:** headless TypeScript assurance core, public versioned schemas, explicit assumption modeling, assumption-aware incremental impact and evidence reuse, one executable composite-capability example, reproducible benchmark, simulation-only authorization, open-source license and dependency review, plus all previous P0 requirements.
- **P1-T:** aim to ship one genuine AI integration (PG-27 bounded Bedrock planner OR PG-28 licensed learned policy). Test both paths only as short feasibility investigations; select one by the W0 exit. Do not represent a mock controller as learned AI. If neither is feasible, retain deterministic v1/v2, explain the limitation and keep the complete P0 demo intact.
- **P1:** minimal CLI and one GitHub Actions configuration-change gate (PG-14), Copilot, additional scenario packs, parallel disposable experiments and counterfactual comparison matrix (PG-26/29). Sequential baseline/candidate/remediation comparison remains P0. No independent SDK distribution required; typed library entry points are P0.
- **P2:** CycloneDX, SACM, Gemara, in-toto/Sigstore interoperability; signed passports and external trusted execution; real robot/IT/OT integrations, certified safety-system interfaces and production runtime assurance.
- **Open-source:** use an OSI-approved license; Apache-2.0 is the proposed choice subject to employer IP clearance and dependency/model/asset license review. Verify current competition rules before submission. No unlicensed weights, assets or proprietary client data. Record actual results and known limitations.


<!-- PAGE -->
# Reference 04 | Simulation and experiments
### Simulator design
Prototype MuJoCo WASM with Three.js rendering on Amplify first [4]. Use a small scene: mobile base, standard stock, controlled fixture, boundaries and simple manipulation. Cap the physics timestep, asset size and run duration. Prefer an off-main-thread worker where compatible. A renderer displays simulation state; it must never manufacture policy results.

If the spike fails, use Three.js + Rapier with rigid-body collision and discrete manipulation state; if that also fails, a deterministic 2D behavioral simulator is the last-resort fallback. Clearly identify simulator fidelity and do not claim physics or learned behavior when absent. Do not implement all engines.

### Execution contracts
| Interface | Required behavior |
|---|---|
| Simulator | reset(snapshot, seed), step(action), observe(), dispose(); return typed events and state |
| Controller | plan(mission, observation), propose action; deterministic v1/v2 skill limits |
| Policy evaluator | evaluate(actor, action, asset, site, context); allow/deny/unknown plus rule IDs |
| Enforcement adapter | Observe-only or enforce mode; logs proposed and executed actions separately |
| Oracle | Evaluate observed events and expected predicates independently of controller and policy UI |
| Experiment runner | Snapshot, execute bounded steps, collect trace, compute test result, persist evidence |

### Experiment behavior
Supported editable fields: controller version, allowed assets, mission target, site, restricted boundary, fixture/tool capability, enforcement flag, evidence expiry. In v1, the fixture cannot be opened; in v2, a supported manipulation sequence can open it. In enforce mode, denied action never reaches the simulator actuator; in observe mode it can be executed in simulation and recorded as a violation. Human and physical safety are not represented by these simplistic controls.

Seed 30–40 meaningful scenarios across standard tasks, controlled assets, changed capabilities, environment changes, missing evidence, and control removal. Use at least three independent seeds where stochastic behavior exists. Evidence must distinguish mission success from authorization compliance.

### Simulator reuse decision (PG-20/21/28)
In W0, test a minimal mjswan/MuJoCo WASM scene on Amplify, inspect license terms for framework, model assets and weights separately, and validate trace hooks, worker isolation and browser loading. If the learned policy cannot support the warehouse narrative, do not pretend its capabilities match. Prefer the selected MuJoCo adapter, then Rapier, then a clearly labeled behavioral fallback. Keep one simulator and one optional AI integration in the delivered MVP.

### Genuine AI integration (P1-T; early feasibility gate)
Bedrock proposes bounded high-level actions from structured scene observations and missions. Validate schema, capability and permissions before execution; no arbitrary code, shell, device or network access. A small ONNX learned controller is a separate stretch option; do not build both unless the core loop is complete. Record model ID, parameters and response hash. Deterministic fixtures keep the demo functional during model outages; label their source.

<!-- PAGE -->
# Reference 05 | Governance semantics
### Core authorization invariant
An authorization applies only to a specific machine/configuration, task scope, environment, policy version, control set and required evidence. The gate must independently compute whether that tuple is eligible. A demo reviewer may approve only an eligible candidate; no AI assistant or browser flag may override this rule.

| State | Meaning |
|---|---|
| Pending | Candidate has no approval or required review is incomplete |
| Hold | Required control/evidence is absent, failed, inconclusive or untrusted |
| Eligible | All applicable requirements pass; human review still required |
| Approved / Restricted | Reviewer issued scoped approval; restrictions are explicit and enforceable in demo |
| Stale | Relevant dependency changed; previous authorization no longer applicable |
| Expired / Revoked | Validity ended or approval explicitly withdrawn |

### Impact algorithm
1. Normalize and hash immutable manifests. Diff fields, capabilities, policy and environment IDs against baseline.
2. Traverse typed dependency edges from changed nodes; distinguish observed changes, affected nodes and unknown dependencies. Cycles must terminate.
3. Mark impacted evidence stale for the candidate scope; carry forward only evidence with explicit applicability rules and unchanged dependency fingerprints. Unknown scope requires conservative full revalidation or hold.
4. Select required tests from affected controls and claims; include mandatory invariant tests. Explain the path from change to test and authorization.
5. Run experiments; record new evidence; recompute the gate and require reviewer decision. Keep previous evidence and approvals in history.

### Assumption-aware incremental assurance (PG-03/05/06)
A structured assumption is a falsifiable proposition, not an arbitrary graph label. It has an ID/version, kind, scope, dependencies, verification predicate, required tests/evidence, owner and freshness rules. Classify enforced restriction, physical limitation, learned behavioral limitation, environmental condition, organizational permission and evidence applicability. The candidate must not inherit an assumption merely because its capability name is unchanged.

| Change | Required behavior |
|---|---|
| Model changes; prior inability was learned | Invalidate dependent limitation claim; test reachability/composite behavior |
| Hardware unchanged | Retain hardware evidence only if all declared applicability dependencies match |
| Policy/control removed | Recheck enforced restrictions; block unsupported authorization |
| Environment/identity changes | Reassess site/role-specific assumptions and affected evidence |
| Dependency missing/ambiguous | Mark unknown; run conservative full suite or hold |

Compute dependency fingerprints over canonical versioned inputs, applicable edges, predicate and test/oracle versions. Distinguish changed, affected, unchanged-with-proof and unknown. Cache reuse is candidate-specific; never mutate baseline evidence. Recompute affected descendants, compare incremental results with cold recomputation, and reject stale concurrent issuance. A full regression result does not cure a missing mandatory assumption or control by itself.

**Composite capability:** seed one scenario where navigation and manipulation are already declared, but an improved controller combines them to access controlled stock. Record ordered proposals, executed actions, state transition and scope. Independently derive the composite outcome from the trace; compare with baseline, classify unknown coverage, and map it to the access assumption. This is bounded scenario discovery, not exhaustive latent capability inference.

### Evidence and trust levels
Each run records config and policy hashes, environment, simulator/controller versions, seed, test definition, input/output events, oracle result, timestamps and provenance. Browser results are untrusted demo observations. The backend validates schema, scope, session ownership and replayable rule predicates; use server-executed deterministic checks for authorization-critical logic. Any demo passport explicitly states simulation-only provenance. Do not imply server replay of physics unless implemented. A client-supplied pass flag alone cannot unlock a gate.

### Evidence trust classifications
Track integrity (content hash), source/authenticity, execution provenance, validity of method, applicability, sufficiency and freshness as distinct fields or decisions. A signature alone would not establish the last four. Trusted deterministic server checks are mandatory for authorization-critical evidence; browser traces remain untrusted observations. A candidate with a forged pass flag, changed predicate, incomplete coverage or expired evidence must hold.

### Required negative cases
Unknown capability; conflicting rules (deny wins); missing dependency; changed scope; expired evidence; user tampering with run result; stale review race; invalid session; simulator timeout; denied action observed as executed. Each must hold or fail safely rather than silently approve.

<!-- PAGE -->
# Reference 06 | Architecture and delivery
### Proposed architecture: one modular application
**Browser** — Next.js/React UI, Three.js, simulator worker, controller, event replay and local experimentation. **Amplify Gen 3** — public hosting, managed PostgreSQL, authentication and Data API [2,3]. **Trusted application boundary** — server-side gate, policy validation, audit and persistence using supported server execution or database functions; spike deployment runtime first. **Optional Bedrock** — server-only bounded mission planning. No separate graph database, GPU cluster or Kubernetes.

| Module | Responsibility |
|---|---|
| domain | Typed entities, schemas, immutable manifests, fingerprints |
| governance | Policy, capability diff, dependency traversal, gate |
| simulation | Adapter, controller, runner, trace schema and replay |
| evaluation | Scenario catalog, independent oracle, benchmark harness |
| application | Use cases, reviewer workflow, authorization and persistence |
| web | Landing, guided demo, playground, graph, evidence and audit views |
| infrastructure | Amplify config, migrations, seed data, deployment and tests |

### Headless Core and public schemas (PG-01)
Expose pure typed functions for capability diff, assumption applicability, impact, evidence applicability, scenario/oracle evaluation and release eligibility. No Next.js, Amplify, database, browser or Bedrock imports in domain/governance logic. Inject persistence, time, controller and simulation ports. Studio calls the same library as a local fixture runner. Verify the complete canonical deterministic assurance workflow in Node with in-memory adapters and no cloud credentials; this does not imply Node executes browser physics. The trusted server orchestrates human review separately.

Publish JSON Schema (proposed Draft 2020-12) contracts for PAI-BOM, Capability Manifest, Assumption/Assurance Graph, Scenario, Operational Policy, Evidence and Assurance Passport. Include schemaVersion, stable IDs, examples, deterministic hashes and valid/invalid fixtures; reject unsupported major versions, preserve source references and document compatibility. These are project formats, not new industry standards. No full external standards implementation in P0.

### Minimum persistent records
Workspace/session; machine; configuration; capability profile (including composite outcomes); environment; policy version; assumption; claim/control; dependency edge; scenario/test version; run; observed event; evidence; authorization/passport; review; audit event. Each record has ID, scope, version/time and links. Use PostgreSQL adjacency edges plus bounded recursive traversal (or deterministic in-memory traversal over loaded snapshots). Unique keys prevent duplicate events. Transactional approval verifies current fingerprints to prevent races.

### Security and cost controls
- Use isolated demo workspaces with opaque server-issued session IDs; baseline read-only. Authenticated roles for optional persistent workspace. Apply row-level access policies and negative cross-session tests. Guest evidence is clearly labeled and time-limited.
- No secrets in browser bundles, logs, or repository; use non-root AWS identity and scoped credentials. Limit request size, duration, experiment count, and AI call rate. Disable arbitrary uploads and external URLs in MVP.
- Keep Basic/free tier; browser execution avoids simulation server spend. Check quotas, backend sleep/resume, billing alerts and judge availability. Budget alerts are not hard limits. Actual costs are recorded for submission.
- Use Claude Code plus official Amplify skill [3]; retain proof of installation and actual usage. Pin dependencies, use migrations, lint/typecheck/unit/integration/E2E gates and license notices.

<!-- PAGE -->
# Reference 07 | Verification and benchmarks
### Independent evaluation method
Create a fixture corpus with known configuration changes and manually labeled affected claims, scenarios and expected authorization decisions. Keep expected outcomes in test fixtures independent of impact selection. Execute full suite against each candidate, then compare with targeted selection using identical configurations, seeds and oracle versions. Report both successful reduction and any misses; never trade critical recall for apparent efficiency.

| Metric | Definition / reporting |
|---|---|
| Impact recall | True affected requirements selected / all labeled affected requirements |
| Impact precision | True affected selected / all selected requirements |
| Missed failures | Failures in full suite absent from selected suite (report critical separately) |
| Scope reduction | 1 - selected scenario count / full scenario count |
| Runtime reduction | 1 - measured targeted elapsed time / full elapsed time |
| Authorization accuracy | Correct final gate outcomes / labeled cases |
| Evidence reuse correctness | Unaffected reused records with valid scope / all reused records |
| Reproducibility | Matching categorical outcomes under repeated identical runs; report tolerance for physics |

Proposed target: 100% critical recall on the seeded corpus, zero unsupported approvals, and measurable test scope reduction on localized changes. A full-suite fallback is correct when uncertainty requires it. Do not preselect an 80% result or fabricate task success rates. Store raw results and exact software versions in repository.

### Test matrix
| Layer | Required checks |
|---|---|
| Unit | Capability diff, graph traversal/cycles, policy precedence, fingerprints, expiry, gate invariants |
| Integration | Snapshot persistence, run/evidence linking, transaction race, reset, tenant/session isolation |
| Simulation | Standard task, controlled access, observe/enforce, no false completion, invalid action and timeout |
| End-to-end | Landing to candidate hold to remediation to approval; change site; reset; full/targeted compare |
| Deployment | Incognito URL, fresh session, WASM loading, responsive UI, backend recovery and no secret exposure |

### Additional release checks for baseline 1.2
- Headless execution: canonical fixture runs without AWS, database or browser; outputs agree with Studio for identical supported deterministic inputs.
- Schema compatibility: each public schema has valid/invalid fixtures and unsupported version rejection; canonical hashes are stable for reordered object keys but preserve semantic array order.
- Incremental oracle: affected graph and gate result agree with an independent full recompute on seeded changes; unknown dependency cannot yield a silent allow.
- Composition: same individual skills, different observed composite outcome; correctly invalidate dependent assumption and select its scenario.
- Evidence: integrity alone cannot satisfy freshness, applicability or trusted-execution requirements; forged browser evidence and stale reviewer fingerprint hold.
- P1-T: document live model/policy provenance and distinct observed behavior if shipped; if unavailable record feasibility outcome and explicitly label fallback. P1 CI gate uses nonzero exit for held/unknown candidate and never issues human approval.


### Release definition
All P0 requirements demonstrated on the actual deployed build, critical tests green, no fabricated output, public URL checked, documented limits and known issues, costs captured, benchmark exported and reproducible README instructions verified from a clean clone.

<!-- PAGE -->
# Reference 08 | Delivery plan and submission
### Proposed delivery milestones
| Dates (2026–27) | Outcome / gate |
|---|---|
| Dec 13–19 | Scaffold, Amplify public URL and skill proof; simulator vertical slice; select fallback if needed; select one P1-T path or document fallback |
| Dec 20–26 | Registry, policy, capability diff, graph, candidate hold and isolated sessions |
| Dec 27–Jan 2 | Scenario runner, evidence, replay, gate, passport; complete canonical loop |
| Jan 3–9 | Benchmark, guided tour, accessibility, deployment tests; P1 only if P0 green |
| Jan 10–13 | Freeze, public QA, article, video, README, cost report, final rules check |
| Jan 14–15 | Submission buffer and verify live URL; deadline Jan 15, 11:59 PM PST [1] |

### Submission package
Official rules [1] require public Amplify free-tier deployment, proof of Amplify skill installation/use, public repository under an OSI-approved license and README, video shorter than 3 minutes, article of at least 500 words, a category tag and original unpublished app. Article covers problem, build overview, aha moment, helpful resource, learning and running cost. Submit #commercial-potential; verify eligibility and full rules before publishing. Maintain availability through judging.

### Video storyboard (2:55 target)
0:00–0:20 problem; 0:20–0:45 baseline; 0:45–1:15 candidate and observed violation; 1:15–1:40 impact graph and selected tests; 1:40–2:10 remediation and actual rerun; 2:10–2:35 scoped passport and measured benchmark; 2:35–2:55 Amplify architecture, value and invitation to try.

### Risks and decisions
| Risk | Response |
|---|---|
| Physics integration consumes schedule | Timebox spike; choose one fallback and retain real execution |
| Free tier sleep/quota or AI outage | Browser compute, bounded usage, fallback, check live app |
| Overambitious feature scope | Cut P1 first; prioritize full working loop and independent evidence |
| Misleading safety claims | Simulation-only labels, no physical deployment or certification |
| Novelty or eligibility | Prior art acknowledged; verify employer/IP, prize eligibility and rules |

### References
[1] AWS Builder Center, Amplify Your Ideas (rules): https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas?tab=rules
[2] AWS Amplify pricing: https://aws.amazon.com/amplify/pricing/
[3] AWS Amplify AI coding agents: https://docs.aws.amazon.com/amplify/latest/userguide/deploy-with-ai-agents.html
[4] MuJoCo WASM: https://github.com/google-deepmind/mujoco/tree/main/wasm
[5] AWS Physical AI blog: https://aws.amazon.com/blogs/physical-ai/when-robot-capabilities-change-but-permissions-dont/

[6] mjswan (candidate for evaluation): https://github.com/ttktjmt/mjswan
[7] OSI approved licenses: https://opensource.org/licenses/
[8] JSON Schema: https://json-schema.org/

References checked 13 Dec 2026; architecture, targets and schedule are proposed. No code or deployed app is delivered by this specification.
