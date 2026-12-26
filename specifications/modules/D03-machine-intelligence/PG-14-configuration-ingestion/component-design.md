# ChangeAdapter · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Authenticate the configured source and normalize source ID, event ID, base digest and proposed manifest in a bounded import envelope. |
| Core behavior | Look up a receipt by source and event before reading the current head. Return the existing candidate for equal content and quarantine conflicting reuse. |
| Result and integration | For new events compare the expected base, fork once and enqueue one idempotent impact computation. Persist errors for explicit reconciliation, never auto-activate. |
| Persistence or local state | Commit the change receipt, candidate and durable outbox atomically. Deduplicate impact jobs by candidate revision. Do not log full supplier payloads. |

Use these boundaries within `packages/machines/src/ChangeAdapter.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-02.4](../../../modules/D03-machine-intelligence/PG-02.4-manifest-comparison/README.md), [PG-06.1](../../../modules/D06-assurance-intelligence/PG-06.1-change-impact-analysis/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — None. Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**received → validated → accepted → impact queued**

On `SOURCE_CONFLICT` stop at the last reliable state. Quarantine the changed payload and show its source reference to a reviewer. Never reuse a conflicting event key. Do not infer a later transition from a button click.

## Security and lifecycle

Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export. Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts.

Quarantine the changed payload and show its source reference to a reviewer. Never reuse a conflicting event key.
