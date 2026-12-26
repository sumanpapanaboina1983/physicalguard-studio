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

## v1.3 judging and release acceptance

See `../hackathon/05_FEATURE_TRACEABILITY.md` and the release gates in `02_JUDGING_AND_RELEASE.md`. These checks supplement existing feature acceptance criteria.

| Feature | Module | Priority | Criteria | Evidence | Acceptance | Status |
|---|---|---|---|---|---|---|
| PG-08 | M06 | P0 | J01,J03 | Scenario regression | Independent oracle detects expected violation | Planned |
| PG-09 | M06 | P0 | J01,J03 | Evidence provenance | Tampered/expired evidence rejected | Planned |
| PG-16 | M06 | P0 | J01,J03 | Benchmark report | Full vs selected counts and misses measured | Planned |
| PG-26 | M06 | P1 | J01,J03 | Parallel experiment branches | If shipped, branch isolation verified | Planned |
| PG-29 | M06 | P1 | J01,J03 | Comparison matrix | If shipped, same inputs and comparable metrics | Planned |
