# PassportExporter · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Resolve the immutable issuance snapshot, preserving exact machine, configuration, site A in this fixture, restrictions, reviewer, timestamps and evidence versions. |
| Core behavior | Serialize historical fields deterministically. Use the single evidence ID in the matrix as a representative member of the immutable list. Never join to latest outcomes while exporting. |
| Result and integration | Render current scope match and effective validity in a separate panel. Warehouse B requires its own assessment and cannot change historical A bytes. |
| Persistence or local state | Store canonical serialized body and digest with issuance. Authorize each export and remove secrets from the model before issuance. Include simulationOnly in all formats. |

Use these boundaries within `packages/authorization/src/PassportExporter.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-11.1](../../../modules/D08-evidence-authorization/PG-11.1-human-approval/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-11.3](../../../modules/D08-evidence-authorization/PG-11.3-expiry-revocation/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**issued → immutable record retrieved → exported**

On `ISSUANCE_MISMATCH` stop at the last reliable state. Block the export if original references cannot be verified. Do not substitute newer evidence. Do not infer a later transition from a button click.

## Security and lifecycle

Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag. Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable.

Block the export if original references cannot be verified. Do not substitute newer evidence. Reproduce the changed evidence IDs after a rerun. Capture an as-issued snapshot exactly once.
