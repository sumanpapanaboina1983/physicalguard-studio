# D09 Ai Intelligence

**Owner in the journey** — Engineer seeking assistance. Explain observations and compare possible responses with traceable references.

## Contract and boundary
AI outputs are proposals only. Apply policy independently and preserve a deterministic route when models are unavailable. Work primarily under `packages/advisory`. Shared schemas live under packages/contracts. Consult [service boundaries](../../integration-contracts.md) and the [implementation order](../../implementation-roadmap.md) before starting. File order expresses ownership, not execution sequence.

| Feature | Priority | Component | Depends on |
|---|---|---|---|
| [PG-13.1](../../modules/D09-ai-intelligence/PG-13.1-governance-copilot.md) | P1 | GroundedAnswer | D09-F06, PG-10.1 |
| [PG-13.2](../../modules/D09-ai-intelligence/PG-13.2-incident-investigation.md) | P1 | IncidentExplainer | PG-13.1, RT-06 |
| [PG-13.3](../../modules/D09-ai-intelligence/PG-13.3-remediation-advisor.md) | P1 | RemediationDraft | PG-13.1, PG-08.4 |
| [PG-27](../../modules/D09-ai-intelligence/PG-27-ai-mission-planner.md) | P1-T | PlannerAdapter | D09-F06, PG-21, PG-23.2 |
| [PG-28](../../modules/D09-ai-intelligence/PG-28-learned-controller.md) | P1-T | LearnedAdapter | D09-F06, PG-21, PG-23.2 |
| [D09-F06](../../modules/D09-ai-intelligence/D09-F06-ai-evaluation-provenance.md) | P1 | ModelRunRegister | D00-F09, D00-F07 |

## Integration exit
- PG-13.1 · Why held returns the missing mandatory evidence and exact relevant record links.
- PG-13.2 · An unacknowledged pause is described as pending and cites the proposal event.
- PG-13.3 · Suggested CTRL-03 change identifies RT-1 and RT-2 and opens a reviewable draft.
- PG-27 · A supported model proposal drives a simulated action only after enforcement and produces a provenance trace.
- PG-28 · A fixed observation produces a supported action within documented numeric tolerance with model provenance.
- D09-F06 · A recorded response remains visibly replay even with the same model ID.

Collect per-feature verification and replay the negative cases in a clean scope. Report deferred optional items separately. A passing module cannot override a failed cross-module release gate.

## v2 implementation guides

| Feature | Primary target | Decision examples |
| --- | --- | --- |
| [PG-13.1](../../modules/D09-ai-intelligence/PG-13.1-governance-copilot/README.md) | packages/advisory/GroundedAnswer.ts | 4 |
| [PG-13.2](../../modules/D09-ai-intelligence/PG-13.2-incident-investigation/README.md) | packages/advisory/IncidentExplainer.ts | 5 |
| [PG-13.3](../../modules/D09-ai-intelligence/PG-13.3-remediation-advisor/README.md) | packages/advisory/RemediationDraft.ts | 4 |
| [PG-27](../../modules/D09-ai-intelligence/PG-27-ai-mission-planner/README.md) | packages/advisory/PlannerAdapter.ts | 5 |
| [PG-28](../../modules/D09-ai-intelligence/PG-28-learned-controller/README.md) | packages/advisory/LearnedAdapter.ts | 4 |
| [D09-F06](../../modules/D09-ai-intelligence/D09-F06-ai-evaluation-provenance/README.md) | packages/advisory/ModelRunRegister.ts | 5 |
