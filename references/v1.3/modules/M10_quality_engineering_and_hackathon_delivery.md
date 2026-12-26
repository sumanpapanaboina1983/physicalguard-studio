# M10 | Quality engineering and hackathon delivery

**Purpose:** Ensure security, reliability, measurable results and a judge-ready release.

**Depends on:** Cross-cutting from M01; release after M01–M08

**Proposed screens/routes:** CI; /health; docs/

**Shared components:** Security middleware, automated tests, telemetry, delivery artifacts

## PG-17 — Security, testing and deployment quality (P0)

**Functional definition.** Implement workspace guards, trusted authorization boundary, schema validation, bounded execution, secret isolation, rate limits and error handling. Run unit, integration, end-to-end and browser tests. Configure spending alerts and verify deployed demo.

**Build components.** ScopeGuard, InputValidator, RateLimiter, TestFixtures, CIWorkflow, SmokeSuite, SecurityTests.

**Interface / data contract.** CI gate: lint/types/unit/integration/E2E/security; errors structured; never log credentials.

**Acceptance criteria (planned).** Cross-session tampering, replay, invalid data, concurrent review and timeouts tested; no public privileged secrets; fresh browser deployed demo passes; quotas documented.

**PG-17.A — Portability and trust gates (P0).** Components: ImportBoundaryLint, HeadlessContractSuite, SchemaFixtureSuite, StaleReviewRaceTest, DependencyLicenseScanner. Acceptance: forbidden cloud/UI imports fail CI; offline canonical assurance works; schema invalid/unknown version rejected; forged browser evidence and race fail closed; dependency and asset/license inventory reviewed. No real hardware transport in MVP.

**Full product extension.** Production security review, observability and disaster recovery.

## PG-18 — Submission and public documentation (P0)

**Functional definition.** Create public landing, repository README, architecture, reproducibility instructions, cost summary, proof of Amplify skill use, short video and technical article; verify current official submission rules before publishing.

**Build components.** README, ArchitectureDoc, BenchmarkReport, DemoScript, Video, Article, SubmissionChecklist.

**Interface / data contract.** release manifest -> commit, live URL, feature status, measured results, known limitations, rules verification.

**Acceptance criteria (planned).** Independent reader opens URL and reproduces scenario; no fabricated results; video/article meet verified competition requirements; actual cost and simulation limitations disclosed.

**PG-18.A — Open-source release (P0).** Components: LICENSE, third-party NOTICE/attributions where applicable, dependency/model/asset inventory, CONTRIBUTING, public schema examples, limitations and release manifest. Proposed Apache-2.0 subject to actual IP/license clearance; use OSI-approved license per verified submission requirements. Acceptance: repo clean clone runs deterministic fixture; required notices included; no private/customer code or secrets; live vs replay vs deterministic explicitly disclosed; rules rechecked before submit. P2 community compatibility process and ecosystem contribution roadmap.

**Full product extension.** Product website, customer documentation and onboarding.

## Module completion gate

All P0 features above satisfy their acceptance conditions with actual observable outputs, automated verification where appropriate, scoped integration with dependent modules, and documented error paths. P1 work is optional and must not weaken P0. P1-T is a prioritized feasibility-gated P1 alternative, not a second mandatory implementation. Provide test evidence and an integration demo at handoff.

## v1.3 judging and release acceptance

See `../hackathon/05_FEATURE_TRACEABILITY.md` and the release gates in `02_JUDGING_AND_RELEASE.md`. These checks supplement existing feature acceptance criteria.

| Feature | Module | Priority | Criteria | Evidence | Acceptance | Status |
|---|---|---|---|---|---|---|
| PG-17 | M10 | P0 | J02 | QA report | Security and deployed smoke suite passes | Planned |
| PG-18 | M10 | P0 | J02,J04 | Submission artifacts | HC01–HC11 verified and links reachable | Planned |

Submission blocked until HC01–HC11 are verified. Maintain evidence registry, run G0–G5, and complete mock judging and benchmark report.
