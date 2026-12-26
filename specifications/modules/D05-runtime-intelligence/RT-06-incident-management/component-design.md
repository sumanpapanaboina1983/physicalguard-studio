# IncidentTimeline · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Correlate telemetry, anomaly, operator response and effects to an immutable incident ID. Check machine and episode before any state transition. |
| Core behavior | Append ordered event and update stage under an expected revision. In this example acknowledged pause changes workflow stage only. Distinguish measured stationarity in the timeline. |
| Result and integration | Close operational work only after observed recovery. Create one independent route-check task and leave assurance open until RT-07 validates it. |
| Persistence or local state | Persist incident projection and unique verification task per incident and requirement. Keep original records when later missions run. |

Use these boundaries within `packages/runtime/src/IncidentTimeline.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [RT-05](../../../modules/D05-runtime-intelligence/RT-05-governed-command-gateway/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [RT-07](../../../modules/D05-runtime-intelligence/RT-07-assurance-feedback/README.md), [PG-13.2](../../../modules/D09-ai-intelligence/PG-13.2-incident-investigation/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**open → response recorded → recovered → follow-up due**

On `INCIDENT_CONFLICT` stop at the last reliable state. Refresh the episode timeline, resolve duplicate event IDs and retry only an uncommitted transition. Do not infer a later transition from a button click.

## Security and lifecycle

Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim. Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated.

Refresh the episode timeline, resolve duplicate event IDs and retry only an uncommitted transition.
