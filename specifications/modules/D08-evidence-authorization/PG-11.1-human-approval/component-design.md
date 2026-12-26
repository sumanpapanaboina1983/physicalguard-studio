# ReviewTransaction · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Resolve authenticated reviewer and scoped assessment. Require an explicit acknowledgment on approval and a reason on rejection. Valid input is assumed in the matrix. |
| Core behavior | Lock the assessment and affected heads in stable order. Recompute eligibility using the authoritative clock and compare the current fingerprint under the same transaction. |
| Result and integration | Commit one decision, approval-only immutable issuance snapshot and audit atomically. A rejection is a decision without a passport. A matching retry reads the existing receipt. |
| Persistence or local state | Unique decision per reviewed fingerprint and request key. Separate cancellation from rejection. Roll back writes on any audit or issuance failure. |

Use these boundaries within `packages/authorization/src/ReviewTransaction.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-10.1](../../../modules/D08-evidence-authorization/PG-10.1-release-gate/README.md), [D08-F07](../../../modules/D08-evidence-authorization/D08-F07-audit-history/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-11.2](../../../modules/D08-evidence-authorization/PG-11.2-assurance-passport/README.md), [PG-17.2](../../../modules/D10-product-assurance/PG-17.2-security-verification/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**review opened → acknowledged → rechecked → committed**

On `STALE_REVIEW` stop at the last reliable state. Clear the acknowledgment, return a conflict and show the changed prerequisites before another decision. Do not infer a later transition from a button click.

## Security and lifecycle

Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag. Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable.

Clear the acknowledgment, return a conflict and show the changed prerequisites before another decision.
