# PhysicalGuard

## v1.3 — binding hackathon delivery requirements

Preserve all ten modules, 30 PG features (23 P0 / 7 P1 including alternative P1-T paths), original functional definitions and production roadmap. W-00 precedes W0: AWS Agent Toolkit installation, official Amplify skill installation **through the Toolkit**, actual skill use in Claude Code, sanitized proof, public Amplify shell and cost baseline. Amplify is the hackathon application platform; core remains portable. Do not expand P1 at expense of P0 or eligibility. All statuses are planned.

Binding supplementary documents (relative to package root): `hackathon/01_COMPLIANCE.md`, `02_JUDGING_AND_RELEASE.md`, `03_DEMO_AND_STORY.md`, `04_BENCHMARK_AND_VALUE.md`, `05_FEATURE_TRACEABILITY.md` (all inside hackathon/). Apply HC01–HC11, G0–G5 and the feature-level judge evidence to every implementation handoff. The official rules prevail over internal targets.

## Full product vision and specification
**When AI capabilities evolve, trust must be re-earned.**
Continuous authorization and change-aware assurance for Physical AI · v1.2 · 13 December 2026

### The next challenge of Physical AI is not intelligence alone. It is operational trust.
Imagine an enterprise that operates autonomous warehouse robots, industrial machines and inspection drones from multiple vendors. Each machine has an intended job, an approved configuration and operating restrictions. Its engineers maintain software and AI models; its safety and security teams assess risk; its operations managers decide where and when the machine can work.

Now imagine an approved warehouse robot receiving a model update that makes it better at manipulating objects. It acquires the ability to open a controlled storage fixture. The enterprise previously relied on its inability to open that fixture as one assumption in its access assessment. The new model improves task performance, but its permissions have not changed. The old approval may not apply to the new configuration.

This is not a problem of whether the AI is smart enough. It is a problem of whether the enterprise can establish that an evolving machine remains authorized for a particular job. Different locations may have different restrictions. A hardware or environment change can invalidate evidence even without a model update. Teams must reconcile information across engineering, policy, simulation, fleet and approval systems.

### What PhysicalGuard does
PhysicalGuard is open-source continuous assurance infrastructure for Physical AI. PhysicalGuard Studio is its interactive enterprise governance and experimentation application for autonomous machines. It connects what a machine can do, what it is permitted to do, the conditions in which it operates, and the evidence that supports its approval. When something changes, it identifies the affected decisions, helps teams regenerate relevant evidence and supports a human-reviewed authorization.

**Capability is not authorization.** A machine that acquires a new skill must not automatically acquire permission to use it.

The initial product targets enterprises adopting robots in logistics and manufacturing. The hackathon demonstrates the complete workflow using a virtual warehouse; the longer-term product connects existing simulation, testing, model registry and fleet systems across vendors. It complements, rather than replaces, functional safety, independent certification and robotics engineering.

The core innovation is an incremental, assumption-aware assurance engine. Like an incremental build system, it identifies the dependencies affected by a change, preserves evidence whose applicability is established, and rebuilds only the assurance required for the new configuration. Unknown dependencies force conservative revalidation or a hold. Other tools can consume the core without adopting the Studio.

### The purpose of this document
The opening chapters tell the product story, explain the user experience and describe why it matters. The remaining technical reference preserves detailed functional requirements, architecture, interfaces, validation, competition and roadmap. The separate MVP specification governs the January 2027 hackathon scope. Nothing in this document claims an implemented product, achieved benchmark or certified safety solution.
<!-- PAGE -->
# 02 | Follow one change through the product
The easiest way to understand PhysicalGuard is to follow a robotics engineer attempting to release an improved controller into a warehouse. At each stage, a different product capability solves a concrete problem.

### Discover: establish the approved baseline
The engineer registers Robot R-104 and its model, software, hardware, tools, operating site and permitted capabilities. The Physical AI Bill of Materials (PAI-BOM) versions those facts. The Command Center shows the current approval and open reassessment work. The reviewer can inspect the exact configuration that was previously assessed.

### Govern: distinguish ability from permission
Policy Studio defines which missions, assets and sites are allowed, the controls required and the evidence needed. In our example, standard inventory retrieval is permitted, but controlled stock is not. Rules are versioned and executable; a natural-language draft is not itself an authoritative policy.

### Understand: see why the old assessment no longer applies
The engineer proposes Model v2. The Capability Registry compares the declared and observed skills with v1. The Assurance Knowledge Graph connects the changed capability to assumptions, risks, controls, tests and approvals. Impact Explorer distinguishes a learned limitation from an enforced control, finds changed individual or composite capabilities, identifies evidence that must be renewed, and explains why unaffected evidence can be retained when explicitly applicable.

### Evaluate: test the actual consequences
The Virtual Laboratory executes the candidate's mission in a simulated warehouse. An independent oracle detects that a completed task violated policy. The engineer adds a restriction or enforcement control, reruns selected experiments, compares the outcomes with the full regression suite, and records evidence with configuration, test and policy versions.

### Authorize: make the decision explicit
The reviewer examines evidence provenance, unresolved findings and the release gate. If the candidate meets mandatory requirements and receives authorized human approval, the product issues an Operational Assurance Passport. This internal record states the exact machine, task, environment, restrictions, versions, validity period and supporting evidence. The existing baseline approval is not silently transferred to the new candidate.

### Continuously assure: detect when trust changes again
When a model, tool, site, control, policy or required evidence changes, PhysicalGuard re-evaluates affected authorizations. It creates a review task rather than quietly relying on outdated evidence. An operator can query the scope of a valid approval; an auditor can trace the decision back to its supporting records. The AI Copilot can explain what changed and suggest next steps, but cannot waive a mandatory requirement or approve a release.

**The closed loop is the product:** discover → govern → understand → evaluate → authorize → reassess. Each screen and engine must support this decision journey.
<!-- PAGE -->
# 03 | A virtual laboratory, not a static governance dashboard
PhysicalGuard must let people discover the value themselves. A public playground allows judges and prospective customers to interact with autonomous machines without buying equipment or installing specialized software.

### Start with a warehouse; expand across industries
In the initial environment, a mobile manipulator navigates a virtual warehouse and retrieves stock. Visitors select a controller, assign a mission, edit permitted assets and enable or disable a simulated authorization control. They observe executed actions, violations and results, replay individual steps, and inspect supporting evidence. Changing input parameters must change computed outcomes when relevant. The demo is not a video or a precomputed sequence.

In the full product, other environments reuse the same assurance engine: a manufacturing arm with a replacement gripper, an inspection drone with a changed mission boundary, autonomous agricultural or construction equipment with a new attachment, or service robots working across facility zones. Each domain pack supplies its own model, policy, scenario and evidence definitions.

### Make the simulation and AI genuine where practical
A browser-native physics adapter (MuJoCo WASM preferred, with a documented fallback) executes virtual actions. Three.js renders state. A deterministic controller provides a repeatable baseline; learned policies can later execute via browser inference or a supported external runtime. An Amazon Bedrock mission planner can turn a human objective into bounded high-level action proposals. It is not a motor controller. The policy engine and independent evaluation remain separate from the planner. The product distinguishes live inference, deterministic fixtures and replayed outputs.

### Explore alternatives before deciding what to deploy
A team can fork an approved configuration into disposable experiments. One branch upgrades a model; another changes the site; a third adds a tool; a fourth combines the upgrade with an explicit control. Each uses its own snapshot, policy version, seed and trace. Bounded parallel workers or external simulation jobs can later evaluate a matrix of alternatives. The comparison highlights task performance, violations, evidence coverage and authorization readiness, without altering the approved baseline.

A counterfactual comparison evaluates alternative remediation controls against identical scenarios and seeds. It presents task success, operational violations, coverage, cost/time and eligibility side by side. It may identify nondominated alternatives (e.g., greater productivity at equal observed compliance), not declare a machine safe or approve it automatically. The MVP compares sequential runs; parallel matrices are P1.

### Three entry points into one application
| Experience | Purpose |
|---|---|
| Guided product tour | Understand the problem and complete a working change-to-approval journey in minutes |
| Interactive playground | Modify machines, missions, environments, policies and controls; run, replay, compare and reset |
| Enterprise studio | Manage inventories, policies, dependencies, evidence, review workflows and operational decisions |

All experiences use the same domain logic. Private demo workspaces isolate visitors. Progressive disclosure, keyboard navigation, labeled statuses and reproducible results make the application accessible and credible. Browser simulation evidence is explicitly labeled; it is not independently verified physical safety evidence.
<!-- PAGE -->
# 04 | Why an enterprise would use this product
PhysicalGuard is intended for the enterprise that adopts and operates intelligent machines, not only the vendor that builds them. The initial buyers are hypothesized to be operations technology and engineering leaders, working with safety, security and AI governance teams.

| Industry | Change that may require a new decision |
|---|---|
| Logistics and warehousing | Robot can reach additional inventory or operate at a new facility |
| Manufacturing | Controller, gripper or production cell changes |
| Utilities and infrastructure | Drone or inspection robot receives new mission boundaries |
| Agriculture and construction | Attachment, terrain or operating assumptions change |
| Healthcare and facilities | Service robot receives new tasks, zones or workflows |

### Value for each decision-maker
Engineers get a precise change analysis and a focused validation plan. Safety and security reviewers get explicit evidence, assumptions and permissions rather than disconnected artifacts. Operations managers see site-specific status and restrictions. Executives see the adoption portfolio and outstanding reviews. Auditors inspect the history; system integrators reuse domain templates.

The intended outcomes are faster change reviews, less unnecessary revalidation, consistent authorization and better traceability. We will validate these claims through benchmarks and future customer pilots. We do not claim reductions in injury, operational incidents or real-world compliance costs.

### How the product differs from existing categories
Simulation tools generate behavioral evidence; fleet tools monitor and operate machines; functional safety technologies provide specialized safety mechanisms; AI governance products assess models and controls. PhysicalGuard intends to connect evidence and changing physical capabilities to enterprise deployment decisions across these systems.

The competitive landscape is not empty. Airlock Robotics addresses robotics release assurance, NVIDIA Halos provides functional safety and inspection infrastructure, and Spherity PACE proposes closely related evidence graphs and passports. The proposed distinction is the integrated, interactive workflow for the enterprise adopter, not a claim that any individual capability is unprecedented. The detailed comparison is in the technical reference.

### Commercial direction
The initial SaaS hypothesis is subscription pricing by managed machines, sites or workflows, with integrations and private deployment options. Reusable policy packs, test libraries, evidence mappings and adapters could become durable differentiation. We must interview real buyers, understand liability and integration access, and validate willingness to pay before committing to a commercial model.

AWS's discussion of changing robotic capabilities and permission scope [1] motivates the problem, but is not evidence of commercial demand. Customer discovery and competitor validation remain necessary.
<!-- PAGE -->
# 05 | How we turn the vision into a product
### A modular architecture with a clear trust boundary
The initial application uses AWS Amplify Gen 3 as its full-stack foundation: public web hosting, managed PostgreSQL, authentication and a data API. A TypeScript domain engine models configurations, policies, dependencies and evidence. Browser simulation provides interactive execution without a dedicated GPU server. A trusted backend handles authorization-critical validation, persistence and reviewer decisions. Optional Bedrock services assist planning and explanations; they never override policy or approval requirements.

Amplify is central because PhysicalGuard is a collaborative, persistent enterprise application, not just a simulation. Its registry, experiment records, evidence, policies and approvals need secure storage and access. The application uses the official Amplify skill with Claude Code, and the hackathon deployment must remain within the competition's free-tier requirements. Runtime compatibility and quotas are technical validation gates.

### Grow from a working wedge, not a feature catalogue
| Horizon | What customers or judges can actually do |
|---|---|
| H0 · Hackathon MVP | Launch a virtual warehouse, upgrade a controller, observe a violation, analyze dependencies, revalidate and issue a fictional scoped approval |
| H1 · Prototype expansion | Explore parallel experiments, live AI planners, copilot, additional environments and basic import/export |
| H2 · Enterprise pilot | Integrate external simulators, model registries and read-only fleet events; strengthen identity, isolation and retention |
| H3 · Commercial platform | Exchange verifiable evidence and signed passports, integrate review systems and scale domain packs and validation jobs |
| H4 · Advanced ecosystem | Incorporate hardware-in-the-loop evidence and appropriately validated supervisory integrations |

Only H0 is the time-boxed hackathon commitment. Other horizons depend on customer validation, integration access, funding and appropriate safety engineering.

### Prove value before claiming it
The evaluation framework compares targeted regression with full-suite results using independently labeled changes, identical inputs and an independent oracle. We report missed failures, recall, precision, evidence reuse, run time and scope reduction. Future customer pilots measure review effort, deployment lead time and other operational outcomes against an agreed baseline. A simulated success is not a real-world safety result.

### Shared scope and release contract (baseline 1.2)
P0 = mandatory hackathon capability; P1-T = prioritized, feasibility-gated target (a subset of P1); P1 = optional after core reliability; P2 = future product. Existing PG-01–PG-30 identifiers and ten modules are retained. There are 23 P0 and 7 P1 features; PG-27 and PG-28 are alternative P1-T options, not two compulsory implementations. Sub-requirement IDs below extend existing features rather than introduce new top-level features.

- **P0:** headless TypeScript assurance core, public versioned schemas, explicit assumption modeling, assumption-aware incremental impact and evidence reuse, one executable composite-capability example, reproducible benchmark, simulation-only authorization, open-source license and dependency review, plus all previous P0 requirements.
- **P1-T:** aim to ship one genuine AI integration (PG-27 bounded Bedrock planner OR PG-28 licensed learned policy). Test both paths only as short feasibility investigations; select one by the W0 exit. Do not represent a mock controller as learned AI. If neither is feasible, retain deterministic v1/v2, explain the limitation and keep the complete P0 demo intact.
- **P1:** minimal CLI and one GitHub Actions configuration-change gate (PG-14), Copilot, additional scenario packs, parallel disposable experiments and counterfactual comparison matrix (PG-26/29). Sequential baseline/candidate/remediation comparison remains P0. No independent SDK distribution required; typed library entry points are P0.
- **P2:** CycloneDX, SACM, Gemara, in-toto/Sigstore interoperability; signed passports and external trusted execution; real robot/IT/OT integrations, certified safety-system interfaces and production runtime assurance.
- **Open-source:** use an OSI-approved license; Apache-2.0 is the proposed choice subject to employer IP clearance and dependency/model/asset license review. Verify current competition rules before submission. No unlicensed weights, assets or proprietary client data. Record actual results and known limitations.


### Read the rest as the engineering contract for the vision
The detailed reference follows the same lifecycle: describe the machine and policy; connect changes to evidence; run experiments; decide authorization; then define platform, data, interfaces, security, evaluation, competitive positioning and submission. Feature IDs PG-01–PG-30 remain stable across both documents. Full-product requirements do not automatically become MVP requirements. The companion MVP determines P0 and stretch scope.

<!-- PAGE -->
# Reference 03 | Registry, capability and policy
### PG-02 · Physical AI Bill of Materials (PAI-BOM)
A product-defined, versioned schema for machine, manufacturer, hardware, firmware, software, AI model, sensor, controller, end effector, capability, environment, identity and evidence dependencies. Import structured JSON and compare snapshots; use immutable versions with stable identifiers and content hashes. Later support vendor adapters, artifact signatures, external component IDs and SBOM/AI-BOM mappings. Do not describe PAI-BOM as an established standard.

Acceptance: an engineer can fork a configuration, change a component and see the exact diff while original evidence and approved configuration remain historical. Unsupported inputs are rejected or explicitly unknown.

### PG-03 · Capability registry and drift detection
Represent declared skills, observed behavior, parameter bounds, preconditions, reachable assets and task composition. Diff added, removed, expanded, reduced and uncertain capabilities. Capture observed capabilities from scenario traces and external evidence. Track changes that increase effectiveness or combine familiar skills into previously unavailable outcomes. A capability profile is not a complete proof of all latent abilities; unknown coverage triggers review.

Acceptance: identify a newly declared manipulation skill, an observed newly reachable asset and changed task scope; surface each source separately. No fabricated capability discovery from model name alone.

### Capability composition as a first-class outcome (PG-03)
Keep capability origin (declared, observed, inferred) separate from shape (primitive, composite), permission (authorized, denied, unknown) and coverage (tested, untested, inconclusive). A composite records ordered action references, preconditions, state transition, outcome, context and trace evidence. A planner improvement may combine existing skills without adding a manifest entry. Evaluate one bounded composition in P0; broader behavioral search, coverage analysis and cross-controller inference are future research. Never infer absence of capability from a finite set of unsuccessful probes.

### PG-04 · Operational Policy Studio
Define versioned, typed rules over subject, machine, action, target asset, site, time, environmental conditions, control requirements and required evidence. Support allow, deny, unknown and explicit restrictions. Deny overrides allow; default deny/hold for missing mandatory context. Provide policy simulator, conflict detection and test cases. In later phases, add policy-as-code export, OPA-compatible adapter and organizational inheritance with controlled exceptions.

Example: Robot R-104 may retrieve standard stock at Warehouse A only; controlled stock requires distinct approval and enforcement. A reviewer may not bypass a mandatory restriction through free-form text. An AI assistant may propose draft rules, never silently publish them.

### PG-01 / PG-12 · Command Center and application foundation
Role-based workspace, machine and site search, filtering by current authorization, stale evidence, pending review and change events. Drill down to graph and evidence. Show counts from persisted records rather than static sample totals. Authenticated enterprise workspace and isolated public demo use common domain logic; full production tenancy is later scope.

<!-- PAGE -->
# Reference 04 | Assurance graph, impact and evidence
### PG-05 · Assurance knowledge graph
Typed, directed dependencies connect machines, versions, capabilities, assumptions, claims, risks, policies, controls, test definitions, evidence and approvals. A claim records a proposition, scope, owner, required evidence and validity conditions. Graph traversal shows why a decision was reached, not merely a visual network. External safety-case evidence can later map to the graph without losing source attribution.

Example dependency path: candidate model → manipulation capability → controlled-asset access assumption → authorization control → restricted mission test → evidence → deployment approval.

### PG-06 · Change-impact and assurance invalidation
Normalize change events; diff old/new versions; compute transitive affected nodes with cycle handling and version-aware edge scope. Classify direct changes, dependent claims, stale evidence, unaffected evidence and unknown dependencies. Produce a test selection plan with dependency explanation and mandatory invariant checks. Unknown coverage requires conservative full revalidation or hold. Existing approved configurations remain approved for their original scope unless their own dependencies change.

Acceptance: changes to a gripper invalidate manipulation evidence, not unrelated evidence where independence is explicitly established. A changed site invalidates site-dependent authorization, even if model hash is unchanged. Unknown dependency coverage cannot silently preserve approval.

### Assumption Registry and incremental assurance semantics (PG-05/06)
The registry makes the rationale for an authorization explicit. Each assumption records type, proposition, owner, scope, dependencies, verification predicate, required evidence/test IDs, validity period and provenance. Types include enforced restriction, physical limitation, learned limitation, environment, organizational permission and evidence applicability. A changed model invalidates dependent behavioral assumptions; a changed control affects enforced restrictions; hardware evidence can survive only with documented unchanged dependencies and applicable scope. Missing relationships are unknown, not evidence of independence.

The impact engine normalizes changes, builds reverse dependency indexes and computes affected closure with cycle handling. Fingerprint canonical inputs, edge conditions, predicate, scope and test/oracle versions. Store candidate-specific applicability links; never overwrite historical evidence. Reuse only where explicit compatibility and all dependency fingerprints match. Compare incremental results against an independent cold recomputation. Re-evaluate required claims and mandatory invariants before the release gate. Stale concurrent reviews cannot issue a passport. Unknown coverage triggers a full suite or hold; missing claims cannot be resolved merely by running more tests.

Future: domain-specific assumption taxonomies, external assurance case mappings, incremental fleet-scale recomputation and event-driven triggers.

### PG-08 · Automated validation and scenario catalog
Schema-driven test definitions include preconditions, environment, mission, controller, control mode, seeds, required observations, expected predicates, severity and linked claims. Support full and targeted regression, repeated runs, imported tests, timeouts, scenario versioning and coverage reports. Test oracle independent of controller and selection algorithm; classify pass/fail/inconclusive. Future: external simulator execution and hardware-in-the-loop evidence.

### PG-09 · Evidence ledger
Immutable records retain source, identity, timestamps, hashes, environment, input, observed trace, expected/actual outcomes, oracle version, provenance and applicability. Track evidence status separately from result. Stale, expired, revoked, inconclusive or untrusted evidence cannot satisfy mandatory requirements. Later include signed attestations, evidence retention and interoperable assurance bundles.

### Evidence trust model (PG-09/10/11)
Assess integrity, authenticity, execution provenance, method validity, applicability, sufficiency and freshness separately. A signed result can still be outdated or methodologically invalid. MVP uses content hashes, scoped immutable records, explicit trust classification and trusted backend checks. Future external evidence uses verified attestation identities, tool/environment provenance, independent simulator or physical validation and revocation; no signature substitutes for safety validation. Use in-toto/Sigstore/SLSA where appropriate rather than invent signing protocols.

### Evidence reuse rule
Reuse is explicit, not inferred merely because a test did not run. Required scope and dependency fingerprints must still match, and policy must allow carry-forward. Explain why reused evidence remains applicable. Preserve original records and create candidate-specific applicability references.

<!-- PAGE -->
# Reference 05 | Virtual Physical AI laboratory
### PG-07, PG-19–25, PG-30 · Interactive playground
A virtual laboratory where judges and engineers interact with machines, rather than observe canned animations. Start with a warehouse mobile manipulator; later provide robotic arm, drone and humanoid environments. Each environment includes scene assets, physical or behavioral simulation, mission catalog, controls, configuration schema and evidence requirements.

| Requirement | Intended behavior |
|---|---|
| PG-20 Physics adapter | MuJoCo WASM preferred; one supported engine initially; fidelity clearly stated |
| PG-21 Controller interface | Replaceable deterministic, learned and AI mission-planning controllers |
| PG-22 Editor | Modify supported model, task, tool, zone, site, control and permission parameters |
| PG-23 Enforcement | Compare observe-only and enforce; log proposals, denials and executed actions |
| PG-24 Replay | Scrub execution trace and inspect observed state and policy decision at each step |
| PG-25 Isolation | Private snapshots per judge/experiment, reset and cleanup; no shared writes |
| PG-30 Guided tour | Same services as expert mode; explain each transition and allow exploration |

### PG-26 / PG-29 · Disposable parallel experiments
Fork an approved baseline into independent immutable snapshots. Each branch varies selected factors (model, gripper, site, permissions, enforcement or environment). Execute sequentially or in bounded parallel workers. Compare task completion, observed violations, performance, affected claims, evidence coverage and authorization readiness. Use common seeds and controlled changes where appropriate. Preserve provenance; delete ephemeral state without modifying original records. Later support cloud simulation job queues and experiment matrices across external providers.

### PG-27 / PG-28 · Genuine AI controllers
Bedrock mission planner consumes structured observations and proposes bounded high-level actions. A deterministic adapter validates schema, permitted actions and capabilities; a separate policy engine gates execution. Learned policies (e.g. small ONNX models) can run locally or via controlled external simulator; model weights and inference metadata are versioned. Separate planning from real-time control. Reproducibility uses saved model responses or deterministic fixtures, labeled as replay rather than live inference.

### Acceptance
Changing a parameter produces new computed execution results. Independent oracle checks observed state, not a hardcoded success flag. At least one supported virtual machine is fully interactive in MVP. Additional environments, parallel workers and learned controllers are expansion paths, not prerequisites to use the core product.

<!-- PAGE -->
# Reference 06 | Authorization, assurance and intelligence
### PG-10 · Deterministic release gate
Evaluate candidate against required controls, policies, evidence applicability, unresolved findings and required reviewers. Return eligibility, status, reason IDs and missing requirements. Gate supports hold, eligible, restricted and approved states without treating automated eligibility as human approval. Policy exceptions require explicit scope, expiry, authority and an auditable risk decision; mandatory non-waivable rules cannot be bypassed.

### PG-11 · Operational Assurance Passport
Machine-readable record binding machine identity, exact configuration, capability profile, mission scope, environment, policy and control versions, evidence references, assumptions, restrictions, reviewer identity, validity and current status. Internal operational authorization only; not a safety certificate. Later add signed and independently verifiable portable records, trust registries, revocation and cross-organization sharing.

### PG-12 · Continuous assurance and audit
Append-only lifecycle events for configuration changes, review decisions, evidence updates, expiration and revocation. Recompute affected authorizations on events or scheduled expiry. Support alerts, remediation ownership, site-level dashboards, exception reviews and export. Use event deduplication and replayable transitions. Later ingest runtime observations and incidents through authenticated adapters.

### PG-13 · PhysicalGuard AI Copilot
Evidence-grounded assistant answers why approval was invalidated, what changed, what tests are required, which sites are affected and what remediation alternatives exist. Generate draft policy and scenario definitions, risk summaries and reviewer packages. Cite internal record IDs and provenance; mark unsupported statements unknown. Constrain model access to authorized scope. Never grant the model approval privileges, runtime control or exemption authority. Verify proposed scenario schema and require review before execution.

### PG-14 · Integration framework
Stable adapter contracts for configuration imports, capability profiles, simulation jobs, test observations, evidence and authorization status. External callers authenticate and supply identity, timestamp and provenance; schema validation and deduplication required. Read-only or advisory initial integrations; any later runtime enforcement is supervisory and must be separately engineered and validated.

### PG-15 · Scenario packs
Warehouse baseline pack first. Manufacturing pack: tool or end-effector change affecting claims. Infrastructure inspection pack: new site/mission constraints. Later humanoid and heterogeneous fleet packs. Each pack supplies versioned fixtures, capability taxonomy, policies, risks, oracle tests and evidence expectations using the same domain model.

<!-- PAGE -->
# Reference 07 | Technical architecture and integrations
### Architectural layers
| Layer | Target components |
|---|---|
| Experience | Next.js, React, TypeScript; registry, policy studio, graph, lab, review and reporting |
| Application platform | AWS Amplify Gen 3 hosting, managed PostgreSQL, Auth, Data API; preview branches |
| Core domain | Versioned manifests, policy evaluation, impact graph, evidence ledger, gate and passport |
| Execution | Browser WASM simulator, controller adapters, test runner, worker scheduler and replay |
| AI services | Amazon Bedrock planning, explanation and scenario drafting; optional local ONNX inference |
| Integration | API/event ingestion, registry/fleet/test adapters, evidence exporters, enterprise identity |
| Operations | Logs, metrics, audit, CI/CD, migrations, quota management, secrets and alerts |

### Distributions and portability (PG-01/14)
Keep one monorepo and ten logical modules. PhysicalGuard Core exposes headless domain/assurance algorithms; Schemas exposes versioned JSON contracts; SDK exposes typed library interfaces; CLI and CI adapters consume them; Lab implements simulator/controller ports; Studio supplies Amplify-hosted user experience; Adapters integrate external systems; Benchmarks publishes reproducible corpora. These are packaging boundaries, not microservices. Core must run with in-memory adapters in Node without cloud, PostgreSQL, browser or LLM. The trusted application boundary adds identity, persistence, evidence validation and human review. A P1 CLI and GitHub Actions workflow evaluate configuration changes and hold releases on nonzero exit; never automatically grant operational approval.

Use mjswan as a candidate reuse path in the W0 simulator/learned-policy spike; verify licenses of all weights and assets, trace instrumentation and actual browser deployment. Prefer reuse over creating a general-purpose simulator. One real AI option is targeted for MVP subject to feasibility; deterministic fallback is explicitly labeled.

### Open contracts and interoperability roadmap
| Project contract | MVP contract | Future interoperability target |
|---|---|---|
| PAI-BOM | Versioned component/config manifest | CycloneDX profile or linked extension |
| Capability Manifest | Primitive/composite capability and provenance | PhysicalGuard-specific semantics; ecosystem mapping |
| Assumption / Assurance Graph | Typed dependencies, claims, predicates | OMG SACM / GSN mapping |
| Scenario | Inputs, expected predicates, seeds, trace requirements | Simulator-specific adapters |
| Operational Policy | Deterministic typed rules | OPA/Rego; Gemara control mapping |
| Evidence Manifest | Results, hashes, scope, trust and provenance | in-toto/Sigstore/SLSA where suitable |
| Assurance Passport | Scoped internal authorization, expiry/review | Signed attestations, revocation and external exchange |

Publish JSON Schema contracts, examples, validators and version compatibility rules in P0; external mappings are P2, not compliance claims. Export should retain source IDs and unknown fields where appropriate; unsupported mappings must fail or report loss. Public contracts should be usable independently of UI. Adopt Apache-2.0 subject to license/IP clearance, include NOTICE and third-party attributions where needed, contribution guidelines and a reproducible example. Preserve software, model weights and asset licensing separately. A public issue/ADR process, contribution tests and stable compatibility policy support long-term community adoption.

### Deployment strategy
MVP: one modular web application, browser-centric experiments, Amplify backend and trusted server-side domain boundary. Verify hosting/runtime/database function capabilities during spike. PostgreSQL adjacency representation supports early graph traversal without another database. Cloud execution is not necessary for judge simulation. Production: introduce durable job orchestration, object storage, queue, enterprise identity, managed compute and graph infrastructure only when throughput, retention or query complexity justify them. Separate data and compute by tenant and region where contractual requirements demand it.

### AWS ecosystem integration roadmap
| Service | Purpose / phase |
|---|---|
| Amplify Gen 3 | Core app, data and identity; MVP |
| Bedrock | Bounded AI mission planning P1-T; copilot P1 |
| Lambda / EventBridge | Change events and trusted computation as needed; P1/later |
| S3 | Large trace and external evidence storage; later |
| SageMaker AI Model Registry | Import model version, metadata and release events; later |
| IoT Core / Greengrass | Read-only edge telemetry/configuration; later |
| IAM, CloudWatch | Scoped access, operational visibility and cost tracking |

Vendor-neutral adapters for ROS 2, NVIDIA Isaac Sim, Halos evidence, fleet orchestration systems and external validation providers are planned. No partnerships or completed integrations are claimed. Preserve a portable core domain and avoid cloud-specific logic in policy and evidence semantics.

<!-- PAGE -->
# Reference 08 | Domain model and API contracts
### Canonical entities
| Entity | Key fields / links |
|---|---|
| Workspace, principal | Tenant/session, role, identity, permission scope |
| Machine, configuration | Machine ID, component versions, manifest hash, source |
| Capability profile | Declared/observed skills, bounds, source, version |
| Environment, mission | Site, layout, assets, action scope, version |
| Policy, control, claim | Rule expression, scope, owner, severity, dependencies |
| Dependency edge | From/to immutable version, type, applicability condition |
| Scenario, run, event | Preconditions, expected predicates, snapshot, seed, observed trace |
| Evidence | Run/source, scope, result, validity, provenance, dependency fingerprint |
| Authorization, review | Exact scope tuple, evidence links, status, approver, expiry |
| Audit/change event | Actor/source, time, previous/new IDs, reason, idempotency key |

### Logical API (proposed; REST or typed service methods)
| Operation | Contract |
|---|---|
| POST /configurations | Validate and create immutable candidate; return version/hash |
| POST /impact-analyses | Compare candidate/baseline; return affected claims/tests and paths |
| POST /experiments | Create bounded run from explicit snapshot and seed |
| POST /experiments/{id}/observations | Validate event provenance and scope; never trust client pass flag |
| GET /experiments/{id} | Trace, result, linked evidence and simulator fidelity |
| POST /authorizations/evaluate | Compute eligibility and blockers without granting approval |
| POST /authorizations/{id}/reviews | Authorized human decision; recheck current dependencies atomically |
| GET /authorizations/check | Exact machine/config/mission/site lookup; fail closed if unknown |
| POST /change-events | Authenticated, deduplicated ingestion; trigger impact assessment |

### Invariants
Immutable versions and historical decisions; deterministic gate; no authorization inheritance across configuration or scope; explicit evidence reuse; deny/hold on missing mandatory context; transactional review prevents stale approval race; revocation and expiration propagate to authorization checks. All endpoints enforce workspace scope and role. API names are conceptual until architecture spike confirms hosting model.

<!-- PAGE -->
# Reference 09 | Security, safety and quality attributes
### Trust boundaries
Public browser, backend and external systems are different trust domains. Client simulations produce demo observations, not verified safety attestations. A trusted backend validates scope, schema and critical deterministic predicates; production requires trusted execution or signed evidence with verified provenance. No public service keys, real machine control, arbitrary tool execution or unrestricted model calls. Audit events are append-only within application policy; cryptographic tamper evidence is future scope, not claimed in MVP.

### Safety boundaries
PhysicalGuard does not replace certified safety controllers, emergency stops, interlocks, hazard assessments, independent certification or competent engineering oversight. The prototype's permission gates are simulated supervisory controls. A denied high-level mission is not a guarantee that an autonomous system cannot take an unsafe action. Real-world use requires domain-specific validation, incident response, operating procedures and appropriate applicable standards. Standards mapping may support review; never equate mapping to conformity or certification.

| Quality attribute | Proposed requirement |
|---|---|
| Security | Least privilege, row-level isolation, authenticated external events, scoped secrets, dependency scans |
| Privacy | Synthetic demo data; configurable retention, redaction and tenant deletion in production |
| Reliability | Idempotent events, retries, explicit error states, no approval on timeout or unknown state |
| Performance | Interactive graph and scenario results for small demo; benchmark larger workloads before SLA |
| Reproducibility | Pin simulator/controller/policy/oracle versions, seed and immutable input snapshots |
| Observability | Trace correlation across changes, runs, evidence and review; no sensitive payload logging |
| Accessibility | Keyboard navigation, non-color status cues, responsive views, accessible labels |
| Maintainability | Modular monolith first, typed contracts, migrations, lint, automated tests, ADRs |
| Portability | Domain independent of simulator, cloud deployment and LLM provider |
| Cost | Bounded experiments, AI rate limits, quotas and actual billing review |

### Threats to test
Cross-workspace access, forged evidence, policy tampering, expired authorization, replayed events, malicious prompt instructions, unauthorized reviewer role, stale race, oversized inputs and simulator crashes. Use safe errors and audit; no hidden bypass paths in guided demo.

<!-- PAGE -->
# Reference 10 | Evaluation, outcomes and roadmap
### PG-16 / PG-17 · Evaluation and quality engineering
Independent fixture corpus with labeled changes, impacted dependencies and expected gate outcomes. Full-suite comparison establishes whether targeted selection misses failures. Report critical recall, precision, missed failures, scope and elapsed-time reduction, authorization correctness, invalidation accuracy, evidence reuse and reproducibility. Publish raw run results and configuration; distinguish simulation-derived metrics from business outcomes. Hold if evidence is uncertain.

Business KPIs for future pilots: time to review a configuration, manual evidence collection effort, frequency of stale approvals, change-related incident trends and deployment lead time. Establish baseline and comparison with customer before claiming ROI. Do not use simulated test success as proof of real safety.

### Delivery horizons
| Horizon | Scope |
|---|---|
| H0 · Hackathon P0 | One warehouse simulation; core governance/evidence loop; public URL; guided demo; benchmark |
| H1 · Stretch / pilot prototype | One feasibility-gated live AI option (early W0 spike); copilot; parallel counterfactual experiments; new scenario packs; CLI/CI and import/export API |
| H2 · Enterprise pilot | Real simulator adapters, model registry and read-only fleet events; stronger tenancy, identity, audit and retention |
| H3 · Enterprise product | Signed passports, evidence exchange, approval integrations, scalable jobs, operational reporting, domain packs |
| H4 · Advanced ecosystem | Hardware-in-loop evidence, validated supervisory integrations, cross-company assurance and standards mappings |

H1–H4 are contingent on customer discovery, technical validation, funding and safety expertise; no delivery dates promised. The hackathon MVP is the only time-boxed scope.

### Open-source adoption path
First publish the hackathon app and reusable core with schemas, fixtures and a license-reviewed dependency inventory. Next release CLI/SDK examples and CI integrations. Invite contributions around capability taxonomy, assurance dependency semantics, benchmark cases and adapters. Pursue CycloneDX/Gemara/SACM mapping and external evidence exchange only after validating actual consumer needs. Later integrate ROS 2, simulator/fleet platforms and IT/OT event sources; telemetry triggers reassessment rather than directly authorizing motion. Production safety, real-time control, liability and certification remain separate qualified engineering work.

### Engineering packages
PG-01 foundation; PG-02/03 registry and capability; PG-04 policy; PG-05/06 graph and impact; PG-07/08 and PG-19–25 simulation/experiments; PG-09 evidence; PG-10/11 gate and passports; PG-12 dashboard/audit; PG-13 copilot; PG-14 adapters; PG-15 scenario packs; PG-16 benchmark; PG-17 security/QA; PG-18 launch assets; PG-26–29 advanced experiments/controllers; PG-30 guided tour. Each package should produce requirements, design notes, tests and acceptance evidence. One modular app, not thirty independent services.

<!-- PAGE -->
# Reference 11 | Competition and commercial model
### Market differentiation — a hypothesis, not exclusivity
| Existing offering | Relevant focus | PhysicalGuard proposed position |
|---|---|---|
| Airlock Robotics [5] | Robotics release safety and test-impact analysis | Enterprise adopter, cross-vendor operational approval rather than engineering release alone |
| NVIDIA Halos [6] | Functional safety stack and inspection ecosystem | Consume external safety evidence, never replace certified controls |
| Spherity PACE [7] | Physical AI assurance evidence graphs and passports (research) | Working interactive experiment-to-authorization workflow; substantial conceptual overlap |
| Applied Intuition / Foretellix | Simulation and validation | Turn observed evidence into scoped authorization and revalidation decisions |
| Fleet management | Monitoring and operations | Track validity of authorization, integrate events rather than replace orchestration |
| Enterprise AI governance | Model risk, controls, compliance | Physical capability, machine and operating context linked to executable tests |

Our proposed distinction is the combination of assumption-aware incremental assurance, individual and composite capability evolution, explicit evidence reuse, targeted executable validation, counterfactual remediation comparison and scoped continuous authorization, exposed as open-source headless infrastructure and a self-service enterprise studio. Prior art overlaps. Avoid 'world first' claims. Public descriptions do not establish comparative performance or product gaps; further competitor testing and customer discovery are necessary.

### Commercial hypotheses
Initial SaaS model priced by managed machines/sites and assurance workflows, with enterprise integration and private deployment tiers. Potential channels: system integrators, robot manufacturers and enterprise AI/OT governance teams. Pricing is intentionally unvalidated. Durable differentiation could arise from domain-specific test libraries, integration adapters, evidence mappings, reusable policy packs and established customer trust — not the dashboard alone.

### Customer discovery and go/no-go
Interview 8–12 engineers, operations/safety leads and enterprise adopters across two target segments. Ask how actual change approvals happen, where evidence is stored, what is revalidated, who owns authorization, and whether buyers would fund a workflow layer. Validate integration access and liability constraints. Pursue pilot only when a specific customer problem, decision owner and measurable baseline are identified.

<!-- PAGE -->
# Reference 12 | Judge-facing pitch and submission strategy
### The memorable story
A warehouse robot gets better at manipulating objects. Its new capability makes a previously inaccessible asset reachable. Existing permission is unchanged. A task succeeds but should not have been authorized. PhysicalGuard detects the new capability, explains affected evidence and holds the candidate. The judge adds an explicit control, reruns relevant experiments, confirms permitted functionality and issues a new scoped internal demo passport. No real robot is needed; the experiment is executed in simulation and governance decisions are computed by working software.

### Why Amplify
Amplify Gen 3 provides hosting, managed PostgreSQL, identity and a data API [2,3], allowing a full-stack enterprise-style prototype to persist versions, policies, evidence and approval workflows without a bespoke infrastructure estate. Browser simulation avoids dedicated GPU infrastructure. Use the mandatory Amplify skill with Claude Code [4] and retain proof. Validate quota, backend pause and public reachability throughout judging. The app should remain usable without optional Bedrock access.

### Judging and deliverables
Technical innovation: change-aware authorization and real experiment loop; craft: public responsive app, reliable reset and reproducible repo; impact: measured benchmark and clear target user; storytelling: the upgrade succeeds yet fails governance. Official competition [8] requires a public Amplify free-tier app, proof of skill use, public OSI-licensed repository and GitHub README, under-three-minute video, article of 500+ words, one category tag and original unpublished work. Proposed category #commercial-potential. Deadline January 15, 2027 at 11:59 PM PST. Verify complete rules and eligibility before submission.

### References (checked 13 December 2026)
[1] AWS Physical AI blog: https://aws.amazon.com/blogs/physical-ai/when-robot-capabilities-change-but-permissions-dont/
[2] AWS Amplify pricing: https://aws.amazon.com/amplify/pricing/
[3] Amplify Gen 3 comparison: https://docs.aws.amazon.com/amplify/latest/userguide/amplify-gen3-vs-amplify-hosting.html
[4] Deploy with AI coding agents: https://docs.aws.amazon.com/amplify/latest/userguide/deploy-with-ai-agents.html
[5] Airlock Robotics: https://airlockrobotics.com/
[6] NVIDIA Halos: https://www.nvidia.com/en-us/ai-trust-center/halos/robotics/
[7] Spherity PACE: https://spherity.github.io/spherity-research/physical-ai-compliance-evidence-pace.html
[8] AWS hackathon rules: https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas?tab=rules
[9] MuJoCo WASM: https://github.com/google-deepmind/mujoco/tree/main/wasm

### Additional design references (candidate ecosystems; integration not verified)
- mjswan: https://github.com/ttktjmt/mjswan
- CycloneDX: https://github.com/CycloneDX/specification
- OMG SACM: https://www.omg.org/spec/SACM/
- Gemara: https://github.com/gemaraproj/gemara
- OPA: https://www.openpolicyagent.org/
- in-toto: https://github.com/in-toto/attestation
- Sigstore: https://docs.sigstore.dev/
- SLSA: https://slsa.dev/
- OSI: https://opensource.org/licenses/
- JSON Schema: https://json-schema.org/

Product name, category, target customers, architecture and prioritization are proposals. Trademark, employer/IP rights, participant/prize eligibility, simulator integration, commercial demand and product performance remain unverified. This document is a specification, not a working application or certified safety solution.
