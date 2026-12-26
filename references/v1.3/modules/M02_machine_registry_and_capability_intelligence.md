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

## v1.3 judging and release acceptance

See `../hackathon/05_FEATURE_TRACEABILITY.md` and the release gates in `02_JUDGING_AND_RELEASE.md`. These checks supplement existing feature acceptance criteria.

| Feature | Module | Priority | Criteria | Evidence | Acceptance | Status |
|---|---|---|---|---|---|---|
| PG-02 | M02 | P0 | J01,J03 | Versioned PAI-BOM comparison | Export validates against schema | Planned |
| PG-03 | M02 | P0 | J01,J03,J04 | New composite capability | Baseline/candidate diff matches fixture | Planned |
