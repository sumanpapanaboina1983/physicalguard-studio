# PreviewDeployment · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Read authorized target, profile, deployment root and cost plan. Abort before provisioning on an unconfirmed allowance. Generate a reviewed preview change using the Amplify skill. |
| Core behavior | Deploy only with existing authorization. Verify revision stamp, signed-out access, application asset MIME types and a scoped create/read through two isolated clients. |
| Result and integration | Disable authoritative paths if private transactions are unavailable. Restore the previous known-good revision on regressions and repeat the health test. |
| Persistence or local state | Record preview revision, region, plan, migration and rollback reference privately. Run the seed migration twice against disposable data before promoting. |

Use these boundaries within `infrastructure/aws and tools/build.mjs`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F03](../../../modules/D00-foundation/D00-F03-project-scaffolding/README.md), [D00-F09](../../../modules/D00-foundation/D00-F09-cost-monitoring/README.md), [D00-F07](../../../modules/D00-foundation/D00-F07-security-configuration/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-18.1](../../../modules/D10-product-assurance/PG-18.1-deployment-verification/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**reviewed plan → preview → verified → promotable**

On `PREVIEW_UNTRUSTED` stop at the last reliable state. Disable writes, verify the server boundary and restore a known build before checking reachability again. A static shell may still run as a demo. Do not infer a later transition from a button click.

## Security and lifecycle

Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing. Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target.

Disable writes, verify the server boundary and restore a known build before checking reachability again. A static shell may still run as a demo.
