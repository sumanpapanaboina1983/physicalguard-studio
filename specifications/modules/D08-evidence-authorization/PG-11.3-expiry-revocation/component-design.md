# ValidityResolver · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Read historical issuance and current revocation, scope and control facts under trusted time. Assume matching site, policy, evidence and issue time zero only in this fixture. |
| Core behavior | Reject revoked records first, enforce the half-open validity interval and re-evaluate required bindings, proof expiry and policy status on every requested use. |
| Result and integration | Append explicit reasoned revocations and require fresh review after revocation. Restoring a missing control never undoes a revoke event. Preserve issuance history. |
| Persistence or local state | Make revocation append-only and idempotent per request. Expire cached projections at the earliest relevant dependency boundary. Return unavailable if live facts cannot be checked. |

Use these boundaries within `packages/authorization/src/ValidityResolver.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-11.2](../../../modules/D08-evidence-authorization/PG-11.2-assurance-passport/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D01-F08](../../../modules/D01-studio/D01-F08-guided-demo/README.md), [PG-17.1](../../../modules/D10-product-assurance/PG-17.1-integrated-testing/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**issued → use evaluated → expired or revoked**

On `CURRENT_USE_DENIED` stop at the last reliable state. Expose the current reason and the separate historical record. A revoked authorization requires a fresh decision. Do not infer a later transition from a button click.

## Security and lifecycle

Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag. Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable.

Expose the current reason and the separate historical record. A revoked authorization requires a fresh decision. Reproduce a lost CTRL-03 binding. Never infer current usability from an earlier approved flag alone.
