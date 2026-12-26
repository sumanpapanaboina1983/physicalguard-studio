# ReproductionGuide · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Assemble a sanitized public-source candidate distinct from the working kit. Include prerequisites, reproducible setup, how the skill was used, system diagram, fixture labels and known limitations. |
| Core behavior | Inventory source, fonts, models, screenshots, licenses and attribution. Remove private artifacts, unapproved assets, machine-specific links and identifiers. |
| Result and integration | Have another reader run the documented path from an empty directory and explain source fidelity. Repair undocumented prerequisites and repeat before requesting public release. |
| Persistence or local state | Pin reproduction log to the source commit and notice inventory digest. Keep the public export separate from internal references and evidence. |

Use these boundaries within `README.md and specifications/hackathon`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F03](../../../modules/D00-foundation/D00-F03-project-scaffolding/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-18.3](../../../modules/D10-product-assurance/PG-18.3-compliance-evidence/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**release inventory → clean reproduction → rights reviewed**

On `GUIDE_INCOMPLETE` stop at the last reliable state. Correct the missing step or notice and repeat from a clean checkout with a different reader. Do not infer a later transition from a button click.

## Security and lifecycle

Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material. A guessed value, test fixture or empty job cannot be evidence of a successful release.

Correct the missing step or notice and repeat from a clean checkout with a different reader.
