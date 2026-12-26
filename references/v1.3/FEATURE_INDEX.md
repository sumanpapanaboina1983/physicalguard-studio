# Feature traceability index

## v1.3 — binding hackathon delivery requirements

Preserve all ten modules, 30 PG features (23 P0 / 7 P1 including alternative P1-T paths), original functional definitions and production roadmap. W-00 precedes W0: AWS Agent Toolkit installation, official Amplify skill installation **through the Toolkit**, actual skill use in Claude Code, sanitized proof, public Amplify shell and cost baseline. Amplify is the hackathon application platform; core remains portable. Do not expand P1 at expense of P0 or eligibility. All statuses are planned.

Binding supplementary documents (relative to package root): `hackathon/01_COMPLIANCE.md`, `02_JUDGING_AND_RELEASE.md`, `03_DEMO_AND_STORY.md`, `04_BENCHMARK_AND_VALUE.md`, `05_FEATURE_TRACEABILITY.md` (all inside hackathon/). Apply HC01–HC11, G0–G5 and the feature-level judge evidence to every implementation handoff. The official rules prevail over internal targets.


All statuses: planned / not implemented / not verified. P0, P1 and P1-T follow MVP v1.2. P1-T is a subset of P1; select one viable AI option during W0. Each row refers to the independently testable feature section in the corresponding module file.

| Feature | Module | Priority | Definition | Status |
|---|---|---|---|---|
| PG-01 | M01 | P0 | Amplify application foundation | Planned |
| PG-25 | M01 | P0 | Isolated judge sessions | Planned |
| PG-02 | M02 | P0 | Physical AI Bill of Materials | Planned |
| PG-03 | M02 | P0 | Capability registry and drift detection | Planned |
| PG-04 | M03 | P0 | Operational Policy Studio | Planned |
| PG-23 | M03 | P0 | Simulated authorization enforcement | Planned |
| PG-05 | M04 | P0 | Assurance knowledge graph | Planned |
| PG-06 | M04 | P0 | Change impact and evidence invalidation | Planned |
| PG-07 | M05 | P0 | Virtual warehouse environment | Planned |
| PG-19 | M05 | P0 | Interactive experiment playground | Planned |
| PG-20 | M05 | P0 | Browser-native physics adapter | Planned |
| PG-21 | M05 | P0 | Pluggable virtual controllers | Planned |
| PG-22 | M05 | P0 | Mission and environment editor | Planned |
| PG-24 | M05 | P0 | Simulation trace and replay | Planned |
| PG-08 | M06 | P0 | Scenario and regression validation | Planned |
| PG-09 | M06 | P0 | Evidence ledger | Planned |
| PG-16 | M06 | P0 | Independent benchmark and evaluation | Planned |
| PG-26 | M06 | P1 | Disposable parallel experiments | Planned |
| PG-29 | M06 | P1 | Comparative experimentation matrix | Planned |
| PG-10 | M07 | P0 | Deterministic release gate | Planned |
| PG-11 | M07 | P0 | Human review and operational assurance passport | Planned |
| PG-12 | M08 | P0 | Command Center and continuous assurance audit | Planned |
| PG-30 | M08 | P0 | Guided interactive product tour | Planned |
| PG-13 | M09 | P1 | Evidence-grounded AI Copilot | Planned |
| PG-14 | M09 | P1 | Configuration change ingestion | Planned |
| PG-15 | M09 | P1 | Additional scenario packs | Planned |
| PG-27 | M09 | P1-T | Live AI mission planner | Planned |
| PG-28 | M09 | P1-T | Learned browser controller | Planned |
| PG-17 | M10 | P0 | Security, testing and deployment quality | Planned |
| PG-18 | M10 | P0 | Submission and public documentation | Planned |

## Added sub-requirements

| Parent | Extension | Module | Priority |
|---|---|---|---|
| PG-01 | PG-01.A Headless core | M01 | P0 |
| PG-01 | PG-01.B Public contracts | M01 | P0 |
| PG-02 | PG-02.A Portable PAI-BOM | M02 | P0 |
| PG-03 | PG-03.A Composite capability | M02 | P0 |
| PG-04 | PG-04.A Permission vs inability | M03 | P0 |
| PG-05 | PG-05.A Assumption Registry | M04 | P0 |
| PG-06 | PG-06.A Assumption applicability and incremental recomputation | M04 | P0 |
| PG-20 | PG-20.A Reuse spike | M05 | P0 decision gate |
| PG-21 | PG-21.A Controller provenance | M05 | P0 |
| PG-08 | PG-08.A Assumption-linked scenarios | M06 | P0 |
| PG-09 | PG-09.A Evidence trust dimensions | M06 | P0 |
| PG-16 | PG-16.A Incremental correctness benchmark | M06 | P0 |
| PG-26 | PG-26.A Counterfactual isolation | M06 | P1 |
| PG-29 | PG-29.A Remediation comparison | M06 | P1 |
| PG-10 | PG-10.A Fail-closed incremental gate | M07 | P0 |
| PG-11 | PG-11.A Passport portability | M07 | P0 |
| PG-12 | PG-12.A Assumption and remediation visibility | M08 | P0/P1 |
| PG-14 | PG-14.A Headless adoption | M09 | P1 |
| PG-27 | PG-27.A Genuine AI target | M09 | P1-T alternative to PG-28 |
| PG-28 | PG-28.A Learned-policy target | M09 | P1-T alternative to PG-27 |
| PG-17 | PG-17.A Portability and trust gates | M10 | P0 |
| PG-18 | PG-18.A Open-source release | M10 | P0 |
