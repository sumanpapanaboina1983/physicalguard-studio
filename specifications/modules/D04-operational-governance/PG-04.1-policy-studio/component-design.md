# RuleEditor · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Build a structured editor for principal, action, asset, site and control references. Preserve a separate working draft from the published head. |
| Core behavior | Validate required fields, supported operations, control existence and rule overlaps. Present field-level diagnostics and the effective scope in plain language. |
| Result and integration | Store valid drafts with a base version. A valid draft is eligible for publication review only. Cancel restores the last persisted draft without changing the head. |
| Persistence or local state | Use a scoped draft revision with author and edit timestamp. Keep publication under D04-F06 and redact sensitive principal metadata. |

Use these boundaries within `packages/policy/src/RuleEditor.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F07](../../../modules/D00-foundation/D00-F07-security-configuration/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-04.3](../../../modules/D04-operational-governance/PG-04.3-policy-simulation/README.md), [D04-F06](../../../modules/D04-operational-governance/D04-F06-policy-versioning/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**published copy → working draft → validated draft**

On `INVALID_PREDICATE` stop at the last reliable state. Keep the draft editable and focus the invalid rule. Active policy continues unchanged. Do not infer a later transition from a button click.

## Security and lifecycle

Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions. Authorization uses explicit deterministic rules. A preview or observation has no power to bind a control or approve a request.

Keep the draft editable and focus the invalid rule. Active policy continues unchanged.
