# M08 | Enterprise studio and product experience

**Purpose:** Make the assurance workflow understandable to judges and enterprise users.

**Depends on:** M01; progressively integrate M02–M07

**Proposed screens/routes:** /studio; /studio/audit; /demo/guided

**Shared components:** Dashboard queries, timeline, guided tour, report views

## PG-12 — Command Center and continuous assurance audit (P0)

**Functional definition.** Display real counts and status derived from scoped records; show baseline/candidate timeline, invalidation reasons, evidence and decision links. Record append-only audit events for state-changing operations.

**Build components.** CommandCenter, StatusSummary, AuditTimeline, AuditWriter, DashboardQueryService.

**Interface / data contract.** getSummary(scope) -> derived counts; getAudit(filter) -> ordered events; mutation + audit atomic where relevant.

**Acceptance criteria (planned).** Fork and hold changes counts; approval or expiry updates status; audit shows actor, old/new IDs and reason; no cross-session records.

**PG-12.A — Assumption and remediation visibility (P0/P1).** Components: AssumptionExplorer, ImpactReasonPanel, EvidenceDispositionView (P0), RemediationMatrixView (P1). Acceptance: click path from candidate to changed assumption, evidence and required test; show reusable/unknown reason and baseline/candidate status separately; optional matrix links each result to its run and never implies authorization.

**Full product extension.** Operational analytics, reports, enterprise retention and alerts.

## PG-30 — Guided interactive product tour (P0)

**Functional definition.** Provide short judge-facing story: baseline, upgrade, impact, run, remediation, revalidate, review. Tour calls real services and lets judge inspect artifacts or switch to free exploration.

**Build components.** GuidedDemoPage, TourStateMachine, StepHelp, ResetDemoButton.

**Interface / data contract.** tour(step,sessionId) -> next action/preconditions; no hardcoded result flags.

**Acceptance criteria (planned).** Fresh browser completes guided journey without login; changing candidate recomputes outcomes; reset works; error step can retry or resume.

**Full product extension.** Role-specific onboarding and tutorial packs.

## Module completion gate

All P0 features above satisfy their acceptance conditions with actual observable outputs, automated verification where appropriate, scoped integration with dependent modules, and documented error paths. P1 work is optional and must not weaken P0. P1-T is a prioritized feasibility-gated P1 alternative, not a second mandatory implementation. Provide test evidence and an integration demo at handoff.

## v1.3 judging and release acceptance

See `../hackathon/05_FEATURE_TRACEABILITY.md` and the release gates in `02_JUDGING_AND_RELEASE.md`. These checks supplement existing feature acceptance criteria.

| Feature | Module | Priority | Criteria | Evidence | Acceptance | Status |
|---|---|---|---|---|---|---|
| PG-12 | M08 | P0 | J02,J03 | Audit and command center | Refresh preserves state and reasons | Planned |
| PG-30 | M08 | P0 | J02,J04 | Guided journey | Independent judge completes flow | Planned |
