# MachineRegistry · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Validate external ID, type and site in the current workspace. Use one immutable physical identity across active and candidate configurations. |
| Core behavior | For registration insert under a composite uniqueness key and return a conflict on duplicate. A fork creates a child configuration under the same machine. |
| Result and integration | Search by name and ID with a stable sort and cursor. The projected physical count is within requestScope, even when another workspace uses the same external label. |
| Persistence or local state | Persist machine, site, active configuration reference and revision. Never join by display name. Restrict record access to its workspace. |

Use these boundaries within `packages/machines/src/MachineRegistry.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F07](../../../modules/D00-foundation/D00-F07-security-configuration/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-02.2](../../../modules/D03-machine-intelligence/PG-02.2-physical-ai-bom/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**proposed identity → registered → configured**

On `DUPLICATE_MACHINE` stop at the last reliable state. Open the existing authorized machine and offer a configuration fork. Do not silently attach or overwrite records. Do not infer a later transition from a button click.

## Security and lifecycle

Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export. Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts.

Open the existing authorized machine and offer a configuration fork. Do not silently attach or overwrite records.
