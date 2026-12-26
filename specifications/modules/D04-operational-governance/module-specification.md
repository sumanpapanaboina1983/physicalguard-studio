# D04 Operational Governance

**Owner in the journey** — Policy owner. Apply explicit permission rules to proposed simulated actions independently of machine skill.

## Contract and boundary
Only isolated experiments may observe a would-deny execution. Denied and unknown commands cannot reach an enforced actuator. Work primarily under `packages/policy`. Shared schemas live under packages/contracts. Consult [service boundaries](../../integration-contracts.md) and the [implementation order](../../implementation-roadmap.md) before starting. File order expresses ownership, not execution sequence.

| Feature | Priority | Component | Depends on |
|---|---|---|---|
| [PG-04.1](../../modules/D04-operational-governance/PG-04.1-policy-studio.md) | P0 | RuleEditor | D00-F07 |
| [PG-04.2](../../modules/D04-operational-governance/PG-04.2-policy-engine.md) | P0 | PolicyEvaluator | D00-F06 |
| [PG-04.3](../../modules/D04-operational-governance/PG-04.3-policy-simulation.md) | P0 | DecisionPreview | PG-04.1, PG-04.2 |
| [PG-23.1](../../modules/D04-operational-governance/PG-23.1-observe-only-mode.md) | P0 | ObservationInterceptor | PG-04.2, PG-24 |
| [PG-23.2](../../modules/D04-operational-governance/PG-23.2-enforcement-mode.md) | P0 | EnforcementBoundary | PG-23.1, D04-F06 |
| [D04-F06](../../modules/D04-operational-governance/D04-F06-policy-versioning.md) | P0 | PolicyPublisher | PG-04.1, PG-04.2 |

## Integration exit
- PG-04.1 · Draft a controlled-stock rule and compare its preview without modifying the published version.
- PG-04.2 · Standard stock in authorized A allows, controlled stock without separate authority denies and missing site holds.
- PG-04.3 · Switch from floor to experiment and see the scope precondition change with trace.
- PG-23.1 · M-002 v2 records would-deny and independently observed access in a sandbox.
- PG-23.2 · CTRL-03 denies the latch command with zero stock movement while ordinary retrieval succeeds.
- D04-F06 · Only a confirmed revision affects active decisions and history still shows previous rules.

Collect per-feature verification and replay the negative cases in a clean scope. Report deferred optional items separately. A passing module cannot override a failed cross-module release gate.

## v2 implementation guides

| Feature | Primary target | Decision examples |
| --- | --- | --- |
| [PG-04.1](../../modules/D04-operational-governance/PG-04.1-policy-studio/README.md) | packages/policy/RuleEditor.ts | 4 |
| [PG-04.2](../../modules/D04-operational-governance/PG-04.2-policy-engine/README.md) | packages/policy/PolicyEvaluator.ts | 5 |
| [PG-04.3](../../modules/D04-operational-governance/PG-04.3-policy-simulation/README.md) | packages/policy/DecisionPreview.ts | 4 |
| [PG-23.1](../../modules/D04-operational-governance/PG-23.1-observe-only-mode/README.md) | packages/policy/ObservationInterceptor.ts | 4 |
| [PG-23.2](../../modules/D04-operational-governance/PG-23.2-enforcement-mode/README.md) | packages/policy/EnforcementBoundary.ts | 5 |
| [D04-F06](../../modules/D04-operational-governance/D04-F06-policy-versioning/README.md) | packages/policy/PolicyPublisher.ts | 4 |
