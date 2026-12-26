# ShipProbe · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Resolve the reviewed app URL and revision from a deployment receipt. Use a clean profile without owner authentication and verify shell, static assets and a visible build stamp. |
| Core behavior | Run a bounded simulation and verify a scoped write after reload and isolation in a second fresh session. A successful HTML response alone has no release value. |
| Result and integration | Exercise failure and rollback on a controlled preview only. If the public revision regresses retain incident evidence and repeat checks against the restored deployment. |
| Persistence or local state | Keep URL, timestamp, build hash, region, browser and observed dependency status with the rollback receipt. Keep operational logs private. |

Use these boundaries within `tests/deployment and infrastructure/aws`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F05](../../../modules/D00-foundation/D00-F05-cloud-environment/README.md), [PG-17.1](../../../modules/D10-product-assurance/PG-17.1-integrated-testing/README.md), [PG-17.2](../../../modules/D10-product-assurance/PG-17.2-security-verification/README.md), [PG-17.4](../../../modules/D10-product-assurance/PG-17.4-visual-accessibility/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-18.3](../../../modules/D10-product-assurance/PG-18.3-compliance-evidence/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**preview tested → public probe → health monitored**

On `PUBLIC_UNAVAILABLE` stop at the last reliable state. Escalate the failed URL, check backend readiness and restore the approved revision before retesting in a new profile. Do not infer a later transition from a button click.

## Security and lifecycle

Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material. A guessed value, test fixture or empty job cannot be evidence of a successful release.

Escalate the failed URL, check backend readiness and restore the approved revision before retesting in a new profile.
