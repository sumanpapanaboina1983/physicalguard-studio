# Implementation roadmap

[Open the v2 implementation guides](implementation-index.md) · [Test coverage](acceptance/v2-matrix.md) · [Test runner](acceptance/v2-conformance.md)

Begin with W-00. Protect the original frontend in parallel. Proceed through the order below, choosing another ready item only when its direct prerequisites are satisfied. The matrix lists hard dependencies. The sequence is a planning aid, not a duration estimate.

| Step | Scope | Slice exit |
|---|---|---|
| 1 | [D00-F01](modules/D00-foundation/D00-F01-hackathon-compliance.md) | One declared category and an assigned row per HC item produce a reviewable tracker |
| 2 | [D00-F02](modules/D00-foundation/D00-F02-toolkit-setup.md) | A fresh Claude session discovers aws-amplify and its action links to an actual revision |
| 3 | [D00-F03](modules/D00-foundation/D00-F03-project-scaffolding.md) | Clean checkout starts current welcome and runs the offline suite with no AWS profile |
| 4 | [D00-F04](modules/D00-foundation/D00-F04-local-environment.md) | Two isolated namespaces start with two machines and five seeded evidence items each |
| 5 | [D00-F06](modules/D00-foundation/D00-F06-domain-architecture.md) | Pinned input produces identical reason codes in Node and the browser adapter |
| 6 | [D00-F07](modules/D00-foundation/D00-F07-security-configuration.md) | Visitors A and B can mutate separate candidates and reset only their own |
| 7 | [D00-F08](modules/D00-foundation/D00-F08-cicd-quality.md) | A clean checkout verifies a pinned revision and saves test counts |
| 8 | [D00-F09](modules/D00-foundation/D00-F09-cost-monitoring.md) | At the last permitted unit exactly one call succeeds and later optional work is disabled |
| 9 | [D00-F05](modules/D00-foundation/D00-F05-cloud-environment.md) | A second signed-out client loads the deployed shell, writes a harmless scoped record and reads only its own data |
| 10 | [D01-F01](modules/D01-studio/D01-F01-design-system.md) | Held, eligible and approved remain distinct without color at 200% zoom |
| 11 | [D01-F02](modules/D01-studio/D01-F02-application-shell.md) | An evidence drill-down returns to the same version and selected row after Back |
| 12 | [PG-20](modules/D02-simulation/PG-20-simulator-adapter.md) | Two same-seed runs yield identical categorical events and poses within recorded tolerance |
| 13 | [D01-F03](modules/D01-studio/D01-F03-simulation-workspace.md) | Switching from 3D to plan at the latch event shows the same pose and cargo |
| 14 | [PG-07](modules/D02-simulation/PG-07-virtual-warehouse.md) | A parcel moves from the correct aisle to staging after a valid pick and place |
| 15 | [D01-F04](modules/D01-studio/D01-F04-fleet-map-inspector.md) | Selecting Relay changes route and inspector without changing Atlas mission or counting v2 twice |
| 16 | [PG-24](modules/D02-simulation/PG-24-simulation-trace-replay.md) | Scrub to just before and after latch opening and obtain corresponding state in both renderers |
| 17 | [D01-F05](modules/D01-studio/D01-F05-comparative-visualization.md) | At 1280×800 the latch difference and policy verdict are readable above the fold |
| 18 | [D02-F07](modules/D02-simulation/D02-F07-resource-management.md) | Exhaust capacity, cancel one run and admit one waiting run exactly once |
| 19 | [PG-02.1](modules/D03-machine-intelligence/PG-02.1-machine-registry.md) | Searching Atlas returns one machine with v1 active even after candidate creation |
| 20 | [PG-02.2](modules/D03-machine-intelligence/PG-02.2-physical-ai-bom.md) | Export then reimport preserves component identities, versions and canonical digest |
| 21 | [PG-21](modules/D02-simulation/PG-21-robot-controllers.md) | Under matched conditions the controllers produce distinguishable proposed action sequences at RS-1 |
| 22 | [PG-02.3](modules/D03-machine-intelligence/PG-02.3-configuration-versioning.md) | Fork 3.8.1 to 4.2.0. Both versions open independently with no inherited authorization |
| 23 | [PG-22](modules/D02-simulation/PG-22-mission-environment-editor.md) | Editing Warehouse A to B creates a new identifier while the original plan remains retrievable |
| 24 | [PG-02.4](modules/D03-machine-intelligence/PG-02.4-manifest-comparison.md) | Reordering equivalent components produces no changes. Controller upgrade isolates manipulation controller |
| 25 | [PG-03.1](modules/D03-machine-intelligence/PG-03.1-capability-registry.md) | CAP-05 remains declared only and untested while CAP-07 permission stays denied |
| 26 | [PG-03.2](modules/D03-machine-intelligence/PG-03.2-capability-observation.md) | Opening RS-1 yields a scoped observation linked to its exact frame |
| 27 | [PG-03.3](modules/D03-machine-intelligence/PG-03.3-capability-drift.md) | Changing a payload bound is classified separately from a newly observed behavior |
| 28 | [PG-03.4](modules/D03-machine-intelligence/PG-03.4-composite-capabilities.md) | The same primitive list in both configurations can yield CAP-07 only for the observed complete chain |
| 29 | [PG-04.1](modules/D04-operational-governance/PG-04.1-policy-studio.md) | Draft a controlled-stock rule and compare its preview without modifying the published version |
| 30 | [PG-04.2](modules/D04-operational-governance/PG-04.2-policy-engine.md) | Standard stock in authorized A allows, controlled stock without separate authority denies and missing site holds |
| 31 | [PG-04.3](modules/D04-operational-governance/PG-04.3-policy-simulation.md) | Switch from floor to experiment and see the scope precondition change with trace |
| 32 | [PG-23.1](modules/D04-operational-governance/PG-23.1-observe-only-mode.md) | M-002 v2 records would-deny and independently observed access in a sandbox |
| 33 | [D04-F06](modules/D04-operational-governance/D04-F06-policy-versioning.md) | Only a confirmed revision affects active decisions and history still shows previous rules |
| 34 | [PG-23.2](modules/D04-operational-governance/PG-23.2-enforcement-mode.md) | CTRL-03 denies the latch command with zero stock movement while ordinary retrieval succeeds |
| 35 | [PG-19](modules/D02-simulation/PG-19-experiment-playground.md) | Run v1 and v2 on M-002 with matching seeds and preserve separate observations and outcomes |
| 36 | [PG-05.1](modules/D06-assurance-intelligence/PG-05.1-assurance-knowledge-graph.md) | Selecting controller shows the complete chain to a release with source IDs |
| 37 | [PG-05.2](modules/D06-assurance-intelligence/PG-05.2-assumption-registry.md) | AS-04 shows bounded v1 observations and a v2 contradiction after discovery |
| 38 | [PG-06.1](modules/D06-assurance-intelligence/PG-06.1-change-impact-analysis.md) | Controller change reaches AS-04 and RT-2 while an independent camera check remains unchanged |
| 39 | [D01-F06](modules/D01-studio/D01-F06-assurance-graph-visualization.md) | Selecting AS-04 highlights CAP-07, CTRL-03 and RT-2 with matching list IDs |
| 40 | [PG-06.4](modules/D06-assurance-intelligence/PG-06.4-evidence-applicability.md) | A camera test with equal required inputs applies after an unrelated controller change |
| 41 | [PG-06.2](modules/D06-assurance-intelligence/PG-06.2-evidence-invalidation.md) | EV-101 depends on controller and goes stale for v2, while matching camera-only EV-104 can transfer |
| 42 | [PG-06.3](modules/D06-assurance-intelligence/PG-06.3-incremental-assurance.md) | Unrelated edits retain proven inputs and produce the same gate requirements as cold recomputation |
| 43 | [PG-08.1](modules/D07-experimentation/PG-08.1-scenario-registry.md) | Search AS-04 and retrieve its controlled-access and contradiction cases with test versions |
| 44 | [PG-08.3](modules/D07-experimentation/PG-08.3-independent-evaluation.md) | M-002 v2 observe succeeds but violates policy. Enforced denial with no movement passes RT-2 |
| 45 | [PG-08.2](modules/D07-experimentation/PG-08.2-experiment-execution.md) | Complete one behavior case and one governance case with independent trace links |
| 46 | [PG-08.4](modules/D07-experimentation/PG-08.4-targeted-regression.md) | AS-04 change selects RT-2 and ordinary-work RT-1 even if only the restricted case changed |
| 47 | [PG-09.1](modules/D08-evidence-authorization/PG-09.1-evidence-ledger.md) | Replay and duplicate ingestion reference the same evidence, a genuinely new run creates a new ID |
| 48 | [PG-09.2](modules/D08-evidence-authorization/PG-09.2-evidence-trust.md) | A previously passing test can display expired for the current scope while history still reads passed |
| 49 | [PG-10.1](modules/D08-evidence-authorization/PG-10.1-release-gate.md) | Valid reused evidence plus required passes and active CTRL-03 produce eligible with no approval event |
| 50 | [PG-16](modules/D07-experimentation/PG-16-benchmarking.md) | Identical comparable runs show counts, matched judgments and links to raw case results |
| 51 | [D08-F07](modules/D08-evidence-authorization/D08-F07-audit-history.md) | An upgrade, validation and reviewer action can be reconstructed in order after reload |
| 52 | [D01-F07](modules/D01-studio/D01-F07-command-center.md) | A held candidate increases held count while fleet count stays two |
| 53 | [PG-11.1](modules/D08-evidence-authorization/PG-11.1-human-approval.md) | A fictional reviewer explicitly acknowledges restrictions and can approve once or reject with reason |
| 54 | [PG-11.2](modules/D08-evidence-authorization/PG-11.2-assurance-passport.md) | Rerunning a standard test after approval leaves original evidence IDs unchanged in exported history |
| 55 | [PG-11.3](modules/D08-evidence-authorization/PG-11.3-expiry-revocation.md) | A record valid immediately before expiry is invalid exactly at expiry and history remains available |
| 56 | [D01-F08](modules/D01-studio/D01-F08-guided-demo.md) | A signed-out visitor completes upgrade, discovery, remediation, benchmark, review and Warehouse B challenge |
| 57 | [PG-17.1](modules/D10-product-assurance/PG-17.1-integrated-testing.md) | A fresh visitor completes the main journey and separate visitor still sees the baseline |
| 58 | [PG-17.2](modules/D10-product-assurance/PG-17.2-security-verification.md) | Each visitor can read only their records and a reviewer can only approve an eligible exact scope |
| 59 | [PG-17.3](modules/D10-product-assurance/PG-17.3-performance-cost.md) | Repeated bounded workload produces raw measurements, distribution and a dated service breakdown |
| 60 | [PG-17.4](modules/D10-product-assurance/PG-17.4-visual-accessibility.md) | All key actions remain reachable at 390 and 1280 widths with readable result labels |
| 61 | [PG-18.1](modules/D10-product-assurance/PG-18.1-deployment-verification.md) | Public URL resolves to submitted revision with interactive demo and functioning scoped persistence |
| 62 | [PG-18.2](modules/D10-product-assurance/PG-18.2-engineering-documentation.md) | Another reader reproduces the local fixture and identifies where synthetic observations originate |
| 63 | [PG-18.3](modules/D10-product-assurance/PG-18.3-compliance-evidence.md) | Each required row has a verified owner, timestamp, revision and accessible artifact |
| 64 | [PG-18.4](modules/D10-product-assurance/PG-18.4-hackathon-submission.md) | Only a complete public entry with exactly one category and all verified materials can be marked ready |
| 65 | [RT-01](modules/D05-runtime-intelligence/RT-01-fleet-telemetry.md) | Interleaved Relay and Atlas samples populate separate inspectors |
| 66 | [RT-02](modules/D05-runtime-intelligence/RT-02-behavior-monitoring.md) | A point two metres perpendicular to a lane produces a two metre offset |
| 67 | [RT-03](modules/D05-runtime-intelligence/RT-03-anomaly-detection.md) | Offsets 1.49, 1.50, 1.51 and 1.60 create one finding at 1.51 |
| 68 | [RT-04](modules/D05-runtime-intelligence/RT-04-intervention-management.md) | Approve pause and verify reviewer identity and proposal timestamp before dispatch |
| 69 | [RT-05](modules/D05-runtime-intelligence/RT-05-governed-command-gateway.md) | One approved simulated pause produces one send and a matching acknowledgment |
| 70 | [RT-06](modules/D05-runtime-intelligence/RT-06-incident-management.md) | Recovery closes the operational episode with a pending verification task |
| 71 | [RT-07](modules/D05-runtime-intelligence/RT-07-assurance-feedback.md) | A matching post-recovery M-001 trace resolves the route check while the finding remains in history |
| 72 | [PG-15](modules/D02-simulation/PG-15-additional-scenario-packs.md) | Selecting the new pack exposes its separate assumptions and coverage |
| 73 | [PG-14](modules/D03-machine-intelligence/PG-14-configuration-ingestion.md) | Repeated event ID and identical payload produce one candidate and one impact assessment |
| 74 | [PG-26](modules/D07-experimentation/PG-26-parallel-experiments.md) | Two variants start from the same seed and changing one leaves the other intact |
| 75 | [PG-29](modules/D07-experimentation/PG-29-comparative-experiments.md) | A slower compliant variant can remain feasible while a faster violating one is excluded |
| 76 | [D09-F06](modules/D09-ai-intelligence/D09-F06-ai-evaluation-provenance.md) | A recorded response remains visibly replay even with the same model ID |
| 77 | [PG-13.1](modules/D09-ai-intelligence/PG-13.1-governance-copilot.md) | Why held returns the missing mandatory evidence and exact relevant record links |
| 78 | [PG-13.2](modules/D09-ai-intelligence/PG-13.2-incident-investigation.md) | An unacknowledged pause is described as pending and cites the proposal event |
| 79 | [PG-13.3](modules/D09-ai-intelligence/PG-13.3-remediation-advisor.md) | Suggested CTRL-03 change identifies RT-1 and RT-2 and opens a reviewable draft |
| 80 | [PG-27](modules/D09-ai-intelligence/PG-27-ai-mission-planner.md) | A supported model proposal drives a simulated action only after enforcement and produces a provenance trace |
| 81 | [PG-28](modules/D09-ai-intelligence/PG-28-learned-controller.md) | A fixed observation produces a supported action within documented numeric tolerance with model provenance |
| 82 | [RT-08](modules/D05-runtime-intelligence/RT-08-ros2-rmf-integration.md) | A known recorded pose renders in the correct warehouse lane with recording provenance |
| 83 | [RT-09](modules/D05-runtime-intelligence/RT-09-automatic-intervention.md) | A matching enabled synthetic case requests exactly one governed virtual pause |


W-00 covers rules and Toolkit. W0 proves Amplify, isolated local data, trusted execution and budget. W1 proves a real matched pair of local warehouse traces. W2 ties observed capability to impact and independent evaluation. W3 connects reviewer, passport, reassessment and benchmark. W4 verifies presentation, deployment and public proof. Start simulator feasibility as soon as the core port exists. Bring D10 test design into each slice. Runtime extension and optional items are separately scheduled. Avoid spending submission time on optional work until the public path and obligations are verified.
