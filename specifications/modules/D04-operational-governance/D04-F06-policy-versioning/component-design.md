# PolicyPublisher · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Require publisher permission and a nonempty reason. Revalidate the draft against the target scope before locking the published head. |
| Core behavior | Compare expected revision and create the new immutable rule bundle, head movement and audit event in one transaction. Invalidate cached assessments after commit. |
| Result and integration | Provide a rollback action that republishes historical content as a fresh head. Keep existing run snapshots pinned to their original rules. |
| Persistence or local state | Unique version per workspace and scope. Store prior pointer, content digest and publish actor. Never rewrite historical rule IDs. |

Use these boundaries within `packages/policy/src/PolicyPublisher.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-04.1](../../../modules/D04-operational-governance/PG-04.1-policy-studio/README.md), [PG-04.2](../../../modules/D04-operational-governance/PG-04.2-policy-engine/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-23.2](../../../modules/D04-operational-governance/PG-23.2-enforcement-mode/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**draft validated → head locked → new version published**

On `POLICY_CONFLICT` stop at the last reliable state. Compare the current published head to the draft. Rebase explicitly and review changed outcomes before resubmission. Do not infer a later transition from a button click.

## Security and lifecycle

Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions. Authorization uses explicit deterministic rules. A preview or observation has no power to bind a control or approve a request.

Compare the current published head to the draft. Rebase explicitly and review changed outcomes before resubmission.
