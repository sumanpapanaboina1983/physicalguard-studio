# WorkspaceBootstrap · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Read the project root, Node major, route inventory and preserved asset digests. Require at least Node 24 for this kit. |
| Core behavior | Prepare only missing workspace metadata in a temporary directory. Validate the welcome page and imports before atomic installation. Count metadata installs as writes. |
| Result and integration | Reuse an intact tree, report local edits for manual merge, and retain vendor notices. Never rerun a frontend generator over Studio. |
| Persistence or local state | Track a baseline tree digest and six route names in the bootstrap report. Restore only this invocation’s newly created metadata on failure. |

Use these boundaries within `package.json and tools/boundaries.mjs`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F02](../../../modules/D00-foundation/D00-F02-toolkit-setup/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D00-F04](../../../modules/D00-foundation/D00-F04-local-environment/README.md), [D00-F05](../../../modules/D00-foundation/D00-F05-cloud-environment/README.md), [D00-F06](../../../modules/D00-foundation/D00-F06-domain-architecture/README.md), [D00-F08](../../../modules/D00-foundation/D00-F08-cicd-quality/README.md), [D01-F01](../../../modules/D01-studio/D01-F01-design-system/README.md), [PG-18.2](../../../modules/D10-product-assurance/PG-18.2-engineering-documentation/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**inventory → stage → verify → install**

On `WORKTREE_CHANGED` stop at the last reliable state. Keep local modifications and show conflicting paths. Regenerate metadata in a disposable copy and merge only reviewed differences. Do not infer a later transition from a button click.

## Security and lifecycle

Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing. Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target.

Keep local modifications and show conflicting paths. Regenerate metadata in a disposable copy and merge only reviewed differences.
