# AuditJournal · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Derive actor, request, context, redacted subject, correlation ID and trusted event time inside the transaction that modifies the subject. |
| Core behavior | Allocate a workspace-local sequence under a transaction lock. Rollback leaves no success event. Treat a repeated committed request as the same event and keep denied attempts in a separate diagnostic stream. |
| Result and integration | Paginate by immutable sequence with a fixed high-water mark. Deep-link to the exact scoped version. Emit sanitized audit exports only to authorized readers. |
| Persistence or local state | Use unique workspace plus sequence and operation keys. Disallow updates to committed facts and avoid recording raw prompts or authorization tokens. |

Use these boundaries within `packages/authorization/src/AuditJournal.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F07](../../../modules/D00-foundation/D00-F07-security-configuration/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D01-F07](../../../modules/D01-studio/D01-F07-command-center/README.md), [PG-11.1](../../../modules/D08-evidence-authorization/PG-11.1-human-approval/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**staged → committed → projected → exported**

On `AUDIT_APPEND_FAILED` stop at the last reliable state. Roll back the associated business mutation, preserve the request key and retry through the complete transaction. Do not infer a later transition from a button click.

## Security and lifecycle

Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag. Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable.

Roll back the associated business mutation, preserve the request key and retry through the complete transaction.
