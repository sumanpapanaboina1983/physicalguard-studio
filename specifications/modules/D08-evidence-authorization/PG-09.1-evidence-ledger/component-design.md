# EvidenceRepository · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Verify scoped immutable trace receipt, assertion revision and observer. Derive the idempotency identity from run, assertion, subject and scope, excluding the proposed verdict. |
| Core behavior | Compare canonical bytes on retry. Identical content returns the original evidence ID. Conflicting content is a conflict, never an update. |
| Result and integration | Insert new evidence with input digests, result, source, validity interval and lineage. A rerun has a new run identity. Historical corrections append and reference the superseded record. |
| Persistence or local state | Use append-only storage, a unique evaluation key and transactionally linked audit record. Keep global result separate from per-target applicability. |

Use these boundaries within `packages/authorization/src/EvidenceRepository.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-08.3](../../../modules/D07-experimentation/PG-08.3-independent-evaluation/README.md), [D00-F07](../../../modules/D00-foundation/D00-F07-security-configuration/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-09.2](../../../modules/D08-evidence-authorization/PG-09.2-evidence-trust/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**verified receipt → appended → referenced**

On `EVIDENCE_KEY_CONFLICT` stop at the last reliable state. Retain the original bytes, reject the replacement and request a distinct upstream run or explicit correction. Do not infer a later transition from a button click.

## Security and lifecycle

Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag. Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable.

Retain the original bytes, reject the replacement and request a distinct upstream run or explicit correction.
