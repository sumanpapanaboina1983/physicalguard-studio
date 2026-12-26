# JourneySuite · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Launch a fresh test workspace and independent peer. Pin the build and catalog. Drive J01 through J06 through real navigation, capturing request and frame identifiers. |
| Core behavior | Assert every screen transition against a second observer, including prior-version stability, negative site challenge and the original peer workspace. Add J07 through J12 as their capabilities land. |
| Result and integration | Fail the journey if a required link is missing or a UI label disagrees with the stored record. The release flag refers to this suite only. Keep explicit failures visible. |
| Persistence or local state | Write a sanitized trace, expected and observed decision IDs, screenshots and per-step timings for each browser. Keep peer data synthetic. |

Use these boundaries within `tests/journeys and tests/integration`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F08](../../../modules/D00-foundation/D00-F08-cicd-quality/README.md), [D01-F08](../../../modules/D01-studio/D01-F08-guided-demo/README.md), [PG-11.3](../../../modules/D08-evidence-authorization/PG-11.3-expiry-revocation/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-18.1](../../../modules/D10-product-assurance/PG-18.1-deployment-verification/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**clean seed → journey recorded → independent comparison**

On `BROKEN_JOURNEY` stop at the last reliable state. Preserve the trace and reproduce from a new profile. Never skip the failed chapter to make the suite green. Do not infer a later transition from a button click.

## Security and lifecycle

Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material. A guessed value, test fixture or empty job cannot be evidence of a successful release.

Preserve the trace and reproduce from a new profile. Never skip the failed chapter to make the suite green.
