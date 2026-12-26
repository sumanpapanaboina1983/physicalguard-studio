# TrustAssessment · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Retrieve the underlying record and trace by scoped IDs rather than trusting a cached eligibility label. Require a supported observer, intact lineage and matching input digest. |
| Core behavior | Determine source trust, method sufficiency and target applicability independently. A signed-looking client value, replay label or original pass alone is insufficient. |
| Result and integration | Evaluate against the required trust level for the simulated scenario. Show each dimension and reason. Missing EV-104 must invalidate the reuse projection. |
| Persistence or local state | Persist the assessment and evidence revision, never rewrite source provenance. Recheck on use to catch missing records and time-based expiry. |

Use these boundaries within `packages/authorization/src/TrustAssessment.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-09.1](../../../modules/D08-evidence-authorization/PG-09.1-evidence-ledger/README.md), [PG-06.4](../../../modules/D06-assurance-intelligence/PG-06.4-evidence-applicability/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [RT-07](../../../modules/D05-runtime-intelligence/RT-07-assurance-feedback/README.md), [PG-10.1](../../../modules/D08-evidence-authorization/PG-10.1-release-gate/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**located → provenance checked → suitability resolved**

On `UNTRUSTED_SOURCE` stop at the last reliable state. Explain the failed trust dimension and require a fresh verified observation. Never upgrade a browser declaration automatically. Do not infer a later transition from a button click.

## Security and lifecycle

Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag. Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable.

Explain the failed trust dimension and require a fresh verified observation. Never upgrade a browser declaration automatically. Reproduce absent EV-104. PG.reuse must resolve every referenced record at use time.
