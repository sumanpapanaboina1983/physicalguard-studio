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

## v1.3 judging and release acceptance

See `../hackathon/05_FEATURE_TRACEABILITY.md` and the release gates in `02_JUDGING_AND_RELEASE.md`. These checks supplement existing feature acceptance criteria.

| Feature | Module | Priority | Criteria | Evidence | Acceptance | Status |
|---|---|---|---|---|---|---|
| PG-13 | M09 | P1 | J01,J02 | Grounded copilot | If shipped, cites evidence and cannot approve | Planned |
| PG-14 | M09 | P1 | J01,J03 | CLI/CI gate | If shipped, headless fixture matches UI | Planned |
| PG-15 | M09 | P1 | J03 | Additional pack | If shipped, isolated reproducible scenarios | Planned |
| PG-27 | M09 | P1-T | J01,J04 | Live AI planner | If selected, genuine call and bounded fallback shown | Planned |
| PG-28 | M09 | P1-T | J01,J04 | Learned controller | If selected, licensed model provenance and actual inference | Planned |
