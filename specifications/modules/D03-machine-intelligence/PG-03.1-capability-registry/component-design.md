# CapabilityCatalog · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Build one row per capability and configuration from the declaration catalog and separately sourced observations. Preserve declared-only and observed-only rows. |
| Core behavior | Resolve permission for this scope with the current policy. In the matrix other prerequisites are satisfied and mayAct is the permission column only. |
| Result and integration | Display origin, operating bounds, test coverage and permission side by side. Link each claim to the supporting record and never use this read model for dispatch. |
| Persistence or local state | Persist declarations and observation references independently. Cache the joined view by configuration, policy and scope revisions. |

Use these boundaries within `packages/machines/src/CapabilityCatalog.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-02.2](../../../modules/D03-machine-intelligence/PG-02.2-physical-ai-bom/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-03.2](../../../modules/D03-machine-intelligence/PG-03.2-capability-observation/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**declared → linked to observation → contextualized**

On `PERMISSION_UNKNOWN` stop at the last reliable state. Retain evidence of ability, disable permission-dependent actions and show which policy input must be resolved. Do not infer a later transition from a button click.

## Security and lifecycle

Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export. Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts.

Retain evidence of ability, disable permission-dependent actions and show which policy input must be resolved.
