# LocalHarness · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Open a private namespace from the versioned seed, allocating fresh IDs or scoped natural keys. Use an injected clock and a recorded seed digest. |
| Core behavior | Compare generation under a lock before writes. Reset rotates generation, cancels jobs and replaces only this namespace in one transaction. |
| Result and integration | Read back two robot identities and five baseline evidence entries, and discard any callback from an earlier generation. |
| Persistence or local state | Key fixtures by namespace, generation and record ID. Keep seed data immutable and never use a cloud connection in the reset path. |

Use these boundaries within `apps/api/src/main.ts and infrastructure/local`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F03](../../../modules/D00-foundation/D00-F03-project-scaffolding/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D00-F07](../../../modules/D00-foundation/D00-F07-security-configuration/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**empty → seeded → active → generation rotated**

On `SEED_INTERRUPTED` stop at the last reliable state. Abort the partial transaction, preserve the previous workspace, and retry with the same signed seed revision or verified local digest. Do not infer a later transition from a button click.

## Security and lifecycle

Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing. Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target.

Abort the partial transaction, preserve the previous workspace, and retry with the same signed seed revision or verified local digest.
