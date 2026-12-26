# M07 | Release authorization and assurance passports

**Purpose:** Convert evidence and policies into a scoped, auditable internal approval.

**Depends on:** M03,M04,M06

**Proposed screens/routes:** /studio/releases; /studio/reviews; /studio/passports

**Shared components:** Trusted gate, review transactions, passport record and validity query

## PG-10 — Deterministic release gate (P0)

**Functional definition.** Evaluate exact machine/configuration/mission/site/policy/control tuple; check required controls, applicable evidence, provenance, expiry and review prerequisites. Produce Hold or Eligible, not automatic approval. Use server-owned records and trusted deterministic checks.

**Build components.** ReleaseGateService, RequirementResolver, BlockerList, GateEvaluator, EligibilityView.

**Interface / data contract.** evaluateAuthorization(scope) -> hold|eligible, blockers, requiredEvidence, fingerprint; fail closed on unknown.

**Acceptance criteria (planned).** Missing, failed, inconclusive, stale, expired or insufficient-trust mandatory evidence holds; valid complete demo fixture eligible; client flag or AI output cannot bypass.

**PG-10.A — Fail-closed incremental gate (P0).** Components: RequirementResolver, TrustPolicyEvaluator, GateFingerprint, ConcurrencyGuard. Check current candidate scope, applicable assumption predicates, evidence sufficiency and mandatory invariants. Acceptance: changed predicate or dependency after review invalidates fingerprint and issuance transaction fails; missing assumption never silently passes after full suite; only eligible status permits human review. Headless library returns eligibility, never human approval.

**Full product extension.** External release pipelines and risk-based requirements.

## PG-11 — Human review and operational assurance passport (P0)

**Functional definition.** Record reviewer action on eligible exact scope and restrictions; atomically recheck fingerprints before issuance. Preserve historical baseline; expiry, revocation and relevant dependency changes affect current validity. Demo approval clearly labeled simulation-only.

**Build components.** ReviewQueue, ReviewForm, PassportView, ReviewService, PassportRepository, AuthorizationCheckService.

**Interface / data contract.** review(scope,gateFingerprint,decision,reason) -> passportId/status; check(scope,now) -> allowed|hold + reason.

**Acceptance criteria (planned).** Review on stale fingerprint rejected; reject or revoke creates audit record; site mismatch denied; expired passport invalid; concurrent change/approval cannot approve old scope.

**PG-11.A — Passport portability (P0).** Components: PassportSchemaValidator, AuthorizationExporter, RevocationLookup. Export scoped internal demo authorization with immutable configuration/control/policy/evidence fingerprints, provenance classification, actor, validity and restrictions. Acceptance: schema-valid export does not authorize another site or configuration; expiry/revocation checked at use; no claim of signature or certification in MVP. P2 signed attestation envelope and key/issuer lifecycle.

**Full product extension.** Signed portable attestations and enterprise separation of duties.

## Module completion gate

All P0 features above satisfy their acceptance conditions with actual observable outputs, automated verification where appropriate, scoped integration with dependent modules, and documented error paths. P1 work is optional and must not weaken P0. P1-T is a prioritized feasibility-gated P1 alternative, not a second mandatory implementation. Provide test evidence and an integration demo at handoff.

## v1.3 judging and release acceptance

See `../hackathon/05_FEATURE_TRACEABILITY.md` and the release gates in `02_JUDGING_AND_RELEASE.md`. These checks supplement existing feature acceptance criteria.

| Feature | Module | Priority | Criteria | Evidence | Acceptance | Status |
|---|---|---|---|---|---|---|
| PG-10 | M07 | P0 | J01,J03,J04 | Candidate gate | Missing/stale evidence blocks approval | Planned |
| PG-11 | M07 | P0 | J01,J03,J04 | Scoped passport | Human review bound to exact snapshot | Planned |
