# D00 Foundation

**Owner in the journey** — Delivery lead. Establish a reproducible local project, accountable AWS usage and a reachable deployment.

## Contract and boundary
Never commit cloud credentials or conflate local success with public availability. Work primarily under `infrastructure`. Shared schemas live under packages/contracts. Consult [service boundaries](../../integration-contracts.md) and the [implementation order](../../implementation-roadmap.md) before starting. File order expresses ownership, not execution sequence.

| Feature | Priority | Component | Depends on |
|---|---|---|---|
| [D00-F01](../../modules/D00-foundation/D00-F01-hackathon-compliance.md) | P0 | SubmissionRegister | None |
| [D00-F02](../../modules/D00-foundation/D00-F02-toolkit-setup.md) | P0 | SkillEvidence | D00-F01 |
| [D00-F03](../../modules/D00-foundation/D00-F03-project-scaffolding.md) | P0 | WorkspaceBootstrap | D00-F02 |
| [D00-F04](../../modules/D00-foundation/D00-F04-local-environment.md) | P0 | LocalHarness | D00-F03 |
| [D00-F05](../../modules/D00-foundation/D00-F05-cloud-environment.md) | P0 | PreviewDeployment | D00-F03, D00-F09, D00-F07 |
| [D00-F06](../../modules/D00-foundation/D00-F06-domain-architecture.md) | P0 | CoreFacade | D00-F03 |
| [D00-F07](../../modules/D00-foundation/D00-F07-security-configuration.md) | P0 | SessionGuard | D00-F04, D00-F06 |
| [D00-F08](../../modules/D00-foundation/D00-F08-cicd-quality.md) | P0 | QualityPipeline | D00-F03 |
| [D00-F09](../../modules/D00-foundation/D00-F09-cost-monitoring.md) | P0 | UsageBudget | D00-F01 |

## Integration exit
- D00-F01 · One declared category and an assigned row per HC item produce a reviewable tracker.
- D00-F02 · A fresh Claude session discovers aws-amplify and its action links to an actual revision.
- D00-F03 · Clean checkout starts current welcome and runs the offline suite with no AWS profile.
- D00-F04 · Two isolated namespaces start with two machines and five seeded evidence items each.
- D00-F05 · A second signed-out client loads the deployed shell, writes a harmless scoped record and reads only its own data.
- D00-F06 · Pinned input produces identical reason codes in Node and the browser adapter.
- D00-F07 · Visitors A and B can mutate separate candidates and reset only their own.
- D00-F08 · A clean checkout verifies a pinned revision and saves test counts.
- D00-F09 · At the last permitted unit exactly one call succeeds and later optional work is disabled.

Collect per-feature verification and replay the negative cases in a clean scope. Report deferred optional items separately. A passing module cannot override a failed cross-module release gate.

## v2 implementation guides

| Feature | Primary target | Decision examples |
| --- | --- | --- |
| [D00-F01](../../modules/D00-foundation/D00-F01-hackathon-compliance/README.md) | infrastructure/register.mjs and tools/readiness.mjs | 5 |
| [D00-F02](../../modules/D00-foundation/D00-F02-toolkit-setup/README.md) | infrastructure/SkillEvidence.ts | 5 |
| [D00-F03](../../modules/D00-foundation/D00-F03-project-scaffolding/README.md) | infrastructure/WorkspaceBootstrap.ts | 4 |
| [D00-F04](../../modules/D00-foundation/D00-F04-local-environment/README.md) | infrastructure/LocalHarness.ts | 4 |
| [D00-F05](../../modules/D00-foundation/D00-F05-cloud-environment/README.md) | infrastructure/PreviewDeployment.ts | 5 |
| [D00-F06](../../modules/D00-foundation/D00-F06-domain-architecture/README.md) | packages/core/CoreFacade.ts | 4 |
| [D00-F07](../../modules/D00-foundation/D00-F07-security-configuration/README.md) | infrastructure/SessionGuard.ts | 4 |
| [D00-F08](../../modules/D00-foundation/D00-F08-cicd-quality/README.md) | infrastructure/QualityPipeline.ts | 5 |
| [D00-F09](../../modules/D00-foundation/D00-F09-cost-monitoring/README.md) | infrastructure/UsageBudget.ts | 4 |
