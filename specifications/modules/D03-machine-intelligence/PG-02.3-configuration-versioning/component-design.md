# ConfigurationService · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Authorize parent read, resolve a scoped idempotency key and compare its input digest before optimistic revision checks. Identical retries read the previous receipt. |
| Core behavior | Lock the current branch head, validate allowed component changes and create an immutable child. Leave the active machine and original passport untouched. |
| Result and integration | Link the new revision to its parent, mark review pending and produce one change event. Return a refresh option on a stale competitor. |
| Persistence or local state | Keep branch pointer and immutable history in separate tables. Bind parent, candidate and request receipt within one transaction. Never clone approval fields. |

Use these boundaries within `packages/machines/src/ConfigurationService.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-02.2](../../../modules/D03-machine-intelligence/PG-02.2-physical-ai-bom/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-22](../../../modules/D02-simulation/PG-22-mission-environment-editor/README.md), [PG-02.4](../../../modules/D03-machine-intelligence/PG-02.4-manifest-comparison/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**base locked → candidate created → review pending**

On `PARENT_CONFLICT` stop at the last reliable state. Reopen the current parent and show changed fields. Require a fresh reviewed fork with a different operation key. Do not infer a later transition from a button click.

## Security and lifecycle

Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export. Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts.

Reopen the current parent and show changed fields. Require a fresh reviewed fork with a different operation key.
