# IsolationSuite · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Use only owned isolated synthetic fixtures. Seed eligible assessments with separate guest and reviewer roles. Define the expected access table independently from application permission code. |
| Core behavior | Exercise authenticated review, list, read, export and reset at the application boundary. This matrix projects the review action with valid reasons and acknowledgment. |
| Result and integration | Read committed counts from an independent test connection and inspect redacted audit reasons. Any denied operation returning a foreign object or committing approval blocks release. |
| Persistence or local state | Retain role labels, expected response category, observed counts and redacted correlation IDs. Never save credentials or full session headers. |

Use these boundaries within `tests/security`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F07](../../../modules/D00-foundation/D00-F07-security-configuration/README.md), [PG-11.1](../../../modules/D08-evidence-authorization/PG-11.1-human-approval/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-18.1](../../../modules/D10-product-assurance/PG-18.1-deployment-verification/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**scopes seeded → boundary exercised → store verified**

On `BOUNDARY_FAILURE` stop at the last reliable state. Block promotion, protect diagnostic material and rerun both the denied and allowed paths after repair. Do not infer a later transition from a button click.

## Security and lifecycle

Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material. A guessed value, test fixture or empty job cannot be evidence of a successful release.

Block promotion, protect diagnostic material and rerun both the denied and allowed paths after repair.
