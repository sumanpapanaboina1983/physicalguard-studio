# Direct prerequisites · topological sequence

| Order | Feature | Requires | Direct consumers |
|---|---|---|---|
| 1 | [D00-F01](modules/D00-foundation/D00-F01-hackathon-compliance.md) | None | D00-F02, D00-F09 |
| 2 | [D00-F02](modules/D00-foundation/D00-F02-toolkit-setup.md) | D00-F01 | D00-F03 |
| 3 | [D00-F03](modules/D00-foundation/D00-F03-project-scaffolding.md) | D00-F02 | D00-F04, D00-F05, D00-F06, D00-F08, D01-F01, PG-18.2 |
| 4 | [D00-F04](modules/D00-foundation/D00-F04-local-environment.md) | D00-F03 | D00-F07 |
| 5 | [D00-F06](modules/D00-foundation/D00-F06-domain-architecture.md) | D00-F03 | D00-F07, PG-20, PG-04.2, PG-05.1 |
| 6 | [D00-F07](modules/D00-foundation/D00-F07-security-configuration.md) | D00-F04, D00-F06 | D00-F05, D01-F02, PG-02.1, PG-04.1, PG-09.1, D08-F07, D09-F06, PG-17.2 |
| 7 | [D00-F08](modules/D00-foundation/D00-F08-cicd-quality.md) | D00-F03 | PG-17.1 |
| 8 | [D00-F09](modules/D00-foundation/D00-F09-cost-monitoring.md) | D00-F01 | D00-F05, D09-F06, PG-17.3 |
| 9 | [D00-F05](modules/D00-foundation/D00-F05-cloud-environment.md) | D00-F03, D00-F09, D00-F07 | PG-18.1 |
| 10 | [D01-F01](modules/D01-studio/D01-F01-design-system.md) | D00-F03 | D01-F02 |
| 11 | [D01-F02](modules/D01-studio/D01-F02-application-shell.md) | D01-F01, D00-F07 | D01-F03, D01-F06 |
| 12 | [PG-20](modules/D02-simulation/PG-20-simulator-adapter.md) | D00-F06 | D01-F03, PG-07, PG-24, D02-F07 |
| 13 | [D01-F03](modules/D01-studio/D01-F03-simulation-workspace.md) | D01-F02, PG-20 | D01-F04, D01-F05 |
| 14 | [PG-07](modules/D02-simulation/PG-07-virtual-warehouse.md) | PG-20 | D01-F04, PG-21, PG-22 |
| 15 | [D01-F04](modules/D01-studio/D01-F04-fleet-map-inspector.md) | D01-F03, PG-07 | D01-F07, RT-01 |
| 16 | [PG-24](modules/D02-simulation/PG-24-simulation-trace-replay.md) | PG-20 | D01-F05, PG-03.2, PG-23.1, RT-01, PG-08.3 |
| 17 | [D01-F05](modules/D01-studio/D01-F05-comparative-visualization.md) | D01-F03, PG-24 | D01-F08 |
| 18 | [D02-F07](modules/D02-simulation/D02-F07-resource-management.md) | PG-20 | PG-19, PG-26, PG-17.3 |
| 19 | [PG-02.1](modules/D03-machine-intelligence/PG-02.1-machine-registry.md) | D00-F07 | PG-02.2 |
| 20 | [PG-02.2](modules/D03-machine-intelligence/PG-02.2-physical-ai-bom.md) | PG-02.1 | PG-21, PG-02.3, PG-03.1 |
| 21 | [PG-21](modules/D02-simulation/PG-21-robot-controllers.md) | PG-07, PG-02.2 | PG-19, PG-27, PG-28 |
| 22 | [PG-02.3](modules/D03-machine-intelligence/PG-02.3-configuration-versioning.md) | PG-02.2 | PG-22, PG-02.4 |
| 23 | [PG-22](modules/D02-simulation/PG-22-mission-environment-editor.md) | PG-07, PG-02.3 | PG-19, PG-15 |
| 24 | [PG-02.4](modules/D03-machine-intelligence/PG-02.4-manifest-comparison.md) | PG-02.3 | PG-03.3, PG-14 |
| 25 | [PG-03.1](modules/D03-machine-intelligence/PG-03.1-capability-registry.md) | PG-02.2 | PG-03.2 |
| 26 | [PG-03.2](modules/D03-machine-intelligence/PG-03.2-capability-observation.md) | PG-03.1, PG-24 | PG-03.3, PG-03.4 |
| 27 | [PG-03.3](modules/D03-machine-intelligence/PG-03.3-capability-drift.md) | PG-02.4, PG-03.2 | PG-06.1 |
| 28 | [PG-03.4](modules/D03-machine-intelligence/PG-03.4-composite-capabilities.md) | PG-03.2 | PG-06.1 |
| 29 | [PG-04.1](modules/D04-operational-governance/PG-04.1-policy-studio.md) | D00-F07 | PG-04.3, D04-F06 |
| 30 | [PG-04.2](modules/D04-operational-governance/PG-04.2-policy-engine.md) | D00-F06 | PG-04.3, PG-23.1, D04-F06 |
| 31 | [PG-04.3](modules/D04-operational-governance/PG-04.3-policy-simulation.md) | PG-04.1, PG-04.2 | None |
| 32 | [PG-23.1](modules/D04-operational-governance/PG-23.1-observe-only-mode.md) | PG-04.2, PG-24 | PG-23.2 |
| 33 | [D04-F06](modules/D04-operational-governance/D04-F06-policy-versioning.md) | PG-04.1, PG-04.2 | PG-23.2 |
| 34 | [PG-23.2](modules/D04-operational-governance/PG-23.2-enforcement-mode.md) | PG-23.1, D04-F06 | PG-19, RT-05, PG-10.1, PG-27, PG-28 |
| 35 | [PG-19](modules/D02-simulation/PG-19-experiment-playground.md) | PG-21, PG-22, D02-F07, PG-23.2 | PG-08.2 |
| 36 | [PG-05.1](modules/D06-assurance-intelligence/PG-05.1-assurance-knowledge-graph.md) | D00-F06 | PG-05.2 |
| 37 | [PG-05.2](modules/D06-assurance-intelligence/PG-05.2-assumption-registry.md) | PG-05.1 | PG-06.1, PG-06.4, PG-08.1 |
| 38 | [PG-06.1](modules/D06-assurance-intelligence/PG-06.1-change-impact-analysis.md) | PG-05.2, PG-03.3, PG-03.4 | D01-F06, PG-14, PG-06.2 |
| 39 | [D01-F06](modules/D01-studio/D01-F06-assurance-graph-visualization.md) | D01-F02, PG-06.1 | D01-F08 |
| 40 | [PG-06.4](modules/D06-assurance-intelligence/PG-06.4-evidence-applicability.md) | PG-05.2 | PG-06.2, PG-09.2 |
| 41 | [PG-06.2](modules/D06-assurance-intelligence/PG-06.2-evidence-invalidation.md) | PG-06.1, PG-06.4 | RT-07, PG-06.3 |
| 42 | [PG-06.3](modules/D06-assurance-intelligence/PG-06.3-incremental-assurance.md) | PG-06.2 | PG-08.4, PG-10.1 |
| 43 | [PG-08.1](modules/D07-experimentation/PG-08.1-scenario-registry.md) | PG-05.2 | PG-15, PG-08.2, PG-08.3 |
| 44 | [PG-08.3](modules/D07-experimentation/PG-08.3-independent-evaluation.md) | PG-24, PG-08.1 | PG-08.2, PG-09.1 |
| 45 | [PG-08.2](modules/D07-experimentation/PG-08.2-experiment-execution.md) | PG-08.1, PG-19, PG-08.3 | PG-08.4, PG-26 |
| 46 | [PG-08.4](modules/D07-experimentation/PG-08.4-targeted-regression.md) | PG-06.3, PG-08.2 | PG-16, PG-10.1, PG-13.3 |
| 47 | [PG-09.1](modules/D08-evidence-authorization/PG-09.1-evidence-ledger.md) | PG-08.3, D00-F07 | PG-09.2 |
| 48 | [PG-09.2](modules/D08-evidence-authorization/PG-09.2-evidence-trust.md) | PG-09.1, PG-06.4 | RT-07, PG-10.1 |
| 49 | [PG-10.1](modules/D08-evidence-authorization/PG-10.1-release-gate.md) | PG-09.2, PG-06.3, PG-08.4, PG-23.2 | PG-16, PG-29, PG-11.1, PG-13.1 |
| 50 | [PG-16](modules/D07-experimentation/PG-16-benchmarking.md) | PG-08.4, PG-10.1 | D01-F08, PG-29, PG-17.3 |
| 51 | [D08-F07](modules/D08-evidence-authorization/D08-F07-audit-history.md) | D00-F07 | D01-F07, PG-11.1 |
| 52 | [D01-F07](modules/D01-studio/D01-F07-command-center.md) | D01-F04, D08-F07 | D01-F08, PG-17.4 |
| 53 | [PG-11.1](modules/D08-evidence-authorization/PG-11.1-human-approval.md) | PG-10.1, D08-F07 | PG-11.2, PG-17.2 |
| 54 | [PG-11.2](modules/D08-evidence-authorization/PG-11.2-assurance-passport.md) | PG-11.1 | PG-11.3 |
| 55 | [PG-11.3](modules/D08-evidence-authorization/PG-11.3-expiry-revocation.md) | PG-11.2 | D01-F08, PG-17.1 |
| 56 | [D01-F08](modules/D01-studio/D01-F08-guided-demo.md) | D01-F05, D01-F06, PG-11.3, PG-16, D01-F07 | PG-17.1, PG-17.4 |
| 57 | [PG-17.1](modules/D10-product-assurance/PG-17.1-integrated-testing.md) | D00-F08, D01-F08, PG-11.3 | PG-18.1 |
| 58 | [PG-17.2](modules/D10-product-assurance/PG-17.2-security-verification.md) | D00-F07, PG-11.1 | PG-18.1 |
| 59 | [PG-17.3](modules/D10-product-assurance/PG-17.3-performance-cost.md) | D00-F09, D02-F07, PG-16 | PG-18.3 |
| 60 | [PG-17.4](modules/D10-product-assurance/PG-17.4-visual-accessibility.md) | D01-F08, D01-F07 | PG-18.1 |
| 61 | [PG-18.1](modules/D10-product-assurance/PG-18.1-deployment-verification.md) | D00-F05, PG-17.1, PG-17.2, PG-17.4 | PG-18.3 |
| 62 | [PG-18.2](modules/D10-product-assurance/PG-18.2-engineering-documentation.md) | D00-F03 | PG-18.3 |
| 63 | [PG-18.3](modules/D10-product-assurance/PG-18.3-compliance-evidence.md) | PG-18.1, PG-18.2, PG-17.3 | PG-18.4 |
| 64 | [PG-18.4](modules/D10-product-assurance/PG-18.4-hackathon-submission.md) | PG-18.3 | None |
| 65 | [RT-01](modules/D05-runtime-intelligence/RT-01-fleet-telemetry.md) | PG-24, D01-F04 | RT-02, RT-08 |
| 66 | [RT-02](modules/D05-runtime-intelligence/RT-02-behavior-monitoring.md) | RT-01 | RT-03 |
| 67 | [RT-03](modules/D05-runtime-intelligence/RT-03-anomaly-detection.md) | RT-02 | RT-04 |
| 68 | [RT-04](modules/D05-runtime-intelligence/RT-04-intervention-management.md) | RT-03 | RT-05 |
| 69 | [RT-05](modules/D05-runtime-intelligence/RT-05-governed-command-gateway.md) | RT-04, PG-23.2 | RT-06 |
| 70 | [RT-06](modules/D05-runtime-intelligence/RT-06-incident-management.md) | RT-05 | RT-07, PG-13.2 |
| 71 | [RT-07](modules/D05-runtime-intelligence/RT-07-assurance-feedback.md) | RT-06, PG-09.2, PG-06.2 | RT-09 |
| 72 | [PG-15](modules/D02-simulation/PG-15-additional-scenario-packs.md) | PG-08.1, PG-22 | None |
| 73 | [PG-14](modules/D03-machine-intelligence/PG-14-configuration-ingestion.md) | PG-02.4, PG-06.1 | None |
| 74 | [PG-26](modules/D07-experimentation/PG-26-parallel-experiments.md) | PG-08.2, D02-F07 | None |
| 75 | [PG-29](modules/D07-experimentation/PG-29-comparative-experiments.md) | PG-16, PG-10.1 | None |
| 76 | [D09-F06](modules/D09-ai-intelligence/D09-F06-ai-evaluation-provenance.md) | D00-F09, D00-F07 | PG-13.1, PG-27, PG-28 |
| 77 | [PG-13.1](modules/D09-ai-intelligence/PG-13.1-governance-copilot.md) | D09-F06, PG-10.1 | PG-13.2, PG-13.3 |
| 78 | [PG-13.2](modules/D09-ai-intelligence/PG-13.2-incident-investigation.md) | PG-13.1, RT-06 | None |
| 79 | [PG-13.3](modules/D09-ai-intelligence/PG-13.3-remediation-advisor.md) | PG-13.1, PG-08.4 | None |
| 80 | [PG-27](modules/D09-ai-intelligence/PG-27-ai-mission-planner.md) | D09-F06, PG-21, PG-23.2 | None |
| 81 | [PG-28](modules/D09-ai-intelligence/PG-28-learned-controller.md) | D09-F06, PG-21, PG-23.2 | None |
| 82 | [RT-08](modules/D05-runtime-intelligence/RT-08-ros2-rmf-integration.md) | RT-01 | None |
| 83 | [RT-09](modules/D05-runtime-intelligence/RT-09-automatic-intervention.md) | RT-07 | None |
