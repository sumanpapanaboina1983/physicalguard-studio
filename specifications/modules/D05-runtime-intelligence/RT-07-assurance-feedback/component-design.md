# IncidentImpact · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Resolve affected claim and incident scope first. Require a fresh compatible M-001 verification run started after the documented recovery cutoff. |
| Core behavior | Check provenance, route version, machine, operating context and complete assertion result. Match a pass only when all dependencies remain valid. |
| Result and integration | Append a resolution link, preserve the original finding and trigger reassessment. Never directly restore a passport or approve a release. |
| Persistence or local state | Link affected claim, incident receipt and validating evidence. Enforce one resolution per task version and retain any subsequent invalidations. |

Use these boundaries within `packages/runtime/src/IncidentImpact.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [RT-06](../../../modules/D05-runtime-intelligence/RT-06-incident-management/README.md), [PG-09.2](../../../modules/D08-evidence-authorization/PG-09.2-evidence-trust/README.md), [PG-06.2](../../../modules/D06-assurance-intelligence/PG-06.2-evidence-invalidation/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [RT-09](../../../modules/D05-runtime-intelligence/RT-09-automatic-intervention/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**follow-up due → evidence checked → assurance reassessed**

On `PROOF_TOO_OLD` stop at the last reliable state. Keep the verification task open and offer the matched post-recovery route test. Do not infer a later transition from a button click.

## Security and lifecycle

Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim. Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated.

Keep the verification task open and offer the matched post-recovery route test.
