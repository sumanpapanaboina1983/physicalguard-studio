# EvidenceRegister · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Read HC01 through HC11 in the original register. Require owner, UTC check time, revision and proof pointer for each due row. Separate the receipt from pre-entry evidence. |
| Core behavior | Check installation and actual skill use against distinct material, verify the public audience of each link and quarantine exposed identifiers. Field preflight does not confirm the content. |
| Result and integration | Record a second reader’s review of current URLs and revision. Invalidate mismatched proof on deployment change. Run receipt mode only after authorized submission. |
| Persistence or local state | Maintain a private register with sanitized references and separate public index. No identity or payment documents in a public source tree. |

Use these boundaries within `infrastructure/register.mjs and specifications/hackathon`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-18.1](../../../modules/D10-product-assurance/PG-18.1-deployment-verification/README.md), [PG-18.2](../../../modules/D10-product-assurance/PG-18.2-engineering-documentation/README.md), [PG-17.3](../../../modules/D10-product-assurance/PG-17.3-performance-cost/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-18.4](../../../modules/D10-product-assurance/PG-18.4-hackathon-submission/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**proof collected → redacted → independently checked**

On `PROOF_STALE` stop at the last reliable state. Invalidate the changed submission item and request proof from the current revision. Recheck audience permissions. Do not infer a later transition from a button click.

## Security and lifecycle

Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material. A guessed value, test fixture or empty job cannot be evidence of a successful release.

Invalidate the changed submission item and request proof from the current revision. Recheck audience permissions.
