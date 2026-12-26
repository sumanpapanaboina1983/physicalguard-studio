# M03 | Operational policy and enforcement

**Purpose:** Separate capability from authorization, with explicit deterministic policy decisions.

**Depends on:** M01,M02

**Proposed screens/routes:** /studio/policies; /studio/policies/test

**Shared components:** Policy editor, rule validator, evaluator, decision trace and simulation enforcement adapter

## PG-04 — Operational Policy Studio (P0)

**Functional definition.** Author versioned rules over action, asset classification, machine, site, principal and control requirements. Validate required context and display conflict diagnostics. Default hold/deny; explicit deny takes precedence.

**Build components.** PolicyEditor, RuleForm, RuleSchema, ConflictChecker, PolicyEvaluator, PolicyVersionRepository.

**Interface / data contract.** evaluate(policyVersion,actor,action,asset,site,context) -> allow|deny|unknown, matchedRuleIds, reasons.

**Acceptance criteria (planned).** Same inputs produce same decision; allowed standard asset passes; controlled asset denied; conflicting allow/deny denies; missing site or unknown action never allows.

**PG-04.A — Permission vs inability (P0).** Components: RestrictionClassifier, PolicyPredicateEvaluator, ControlRequirementResolver. Rule contract references explicit control ID and required assumption IDs; policy permission never inferred from absent capability. Acceptance: same forbidden target with baseline incapacity and candidate capability remains denied; removing required control makes gate hold even if no prohibited event has yet occurred. P2: OPA/Rego and Gemara mappings, not a dependency for MVP.

**Full product extension.** Policy-as-code exports, OPA adapter, organizational inheritance.

## PG-23 — Simulated authorization enforcement (P0)

**Functional definition.** Intercept every proposed high-level action before it reaches virtual actuator. Observe-only mode records and permits simulator-only attempts; enforce mode blocks denied/unknown actions. Always keep proposed and executed events distinct.

**Build components.** ActionValidator, EnforcementAdapter, DecisionTrace, ModeSelector.

**Interface / data contract.** authorizeProposal(proposal,scope,mode) -> decision + executed flag; no real-device transport.

**Acceptance criteria (planned).** With v2 and restricted mission: observe records actual violation when executed; enforce prevents denied action and records rejection; invalid actions never reach simulator in either mode.

**Full product extension.** Validated supervisory adapters; never replacement for certified safety.

## Module completion gate

All P0 features above satisfy their acceptance conditions with actual observable outputs, automated verification where appropriate, scoped integration with dependent modules, and documented error paths. P1 work is optional and must not weaken P0. P1-T is a prioritized feasibility-gated P1 alternative, not a second mandatory implementation. Provide test evidence and an integration demo at handoff.

## v1.3 judging and release acceptance

See `../hackathon/05_FEATURE_TRACEABILITY.md` and the release gates in `02_JUDGING_AND_RELEASE.md`. These checks supplement existing feature acceptance criteria.

| Feature | Module | Priority | Criteria | Evidence | Acceptance | Status |
|---|---|---|---|---|---|---|
| PG-04 | M03 | P0 | J01,J03 | Capability versus permission rule | Same capability with differing site rule yields expected decisions | Planned |
| PG-23 | M03 | P0 | J01,J03,J04 | Enforced versus observe-only trace | Restricted action denied; legal action succeeds | Planned |
