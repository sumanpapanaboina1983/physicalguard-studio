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

## v1.3 judging and release acceptance

See `../hackathon/05_FEATURE_TRACEABILITY.md` and the release gates in `02_JUDGING_AND_RELEASE.md`. These checks supplement existing feature acceptance criteria.

| Feature | Module | Priority | Criteria | Evidence | Acceptance | Status |
|---|---|---|---|---|---|---|
| PG-05 | M04 | P0 | J01,J03 | Assumption dependency chain | Graph trace links configuration to evidence | Planned |
| PG-06 | M04 | P0 | J01,J03,J04 | Impact and invalidation | Targeted result agrees with full fixture evaluation | Planned |
