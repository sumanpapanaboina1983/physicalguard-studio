# EntryChecklist · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Review the current official entry form and exclusions. Freeze the proposed revision and verify live app, repository, article and recording. Assume remaining checks are satisfied only inside these synthetic rows. |
| Core behavior | Check exactly one allowed category, actual article word count, duration below 180 seconds, spoken disclosure, description prefix, rights and original work. The disclosure field represents both disclosure checks. |
| Result and integration | Report all independent blockers and keep submission manual. After actual authorized entry capture private confirmation and monitor public availability through judging. |
| Persistence or local state | Record the reviewed release manifest and sanitized timestamps. Distinguish ready for owner review, submitted and confirmed. Never turn a local green status into a receipt. |

Use these boundaries within `tools/readiness.mjs and specifications/hackathon`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-18.3](../../../modules/D10-product-assurance/PG-18.3-compliance-evidence/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — None. Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**draft → ready for owner → submitted → confirmed**

On `ENTRY_INCOMPLETE` stop at the last reliable state. Keep the entry in draft. Correct each remaining obligation and recheck the public materials before owner submission. Do not infer a later transition from a button click.

## Security and lifecycle

Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material. A guessed value, test fixture or empty job cannot be evidence of a successful release.

Keep the entry in draft. Correct each remaining obligation and recheck the public materials before owner submission.
