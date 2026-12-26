# RecordedFleetBridge · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Read an offline recording using a configured message allowlist. Map known robot identifiers, time base, units and frame transforms without initializing a publisher. |
| Core behavior | Apply the approved rigid transform to pose and heading. The test uses translation plus three metres on X with no rotation. Quarantined coordinates are masked test values and must never render. |
| Result and integration | Feed normalized frames through RT-01 with recording provenance. Reject unmapped or inconsistent frames and mark operator controls unavailable. |
| Persistence or local state | Capture recording digest, transform revision, topic and source timestamp. Use only local test material and no device credentials. |

Use these boundaries within `packages/runtime/src/RecordedFleetBridge.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [RT-01](../../../modules/D05-runtime-intelligence/RT-01-fleet-telemetry/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — None. Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**recording checked → frame normalized → replayed**

On `FRAME_UNMAPPED` stop at the last reliable state. Quarantine that sample, identify its source coordinate frame and replay only with a reviewed mapping. Do not infer a later transition from a button click.

## Security and lifecycle

Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim. Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated.

Quarantine that sample, identify its source coordinate frame and replay only with a reviewed mapping.
