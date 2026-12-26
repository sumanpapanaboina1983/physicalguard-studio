# SessionGuard · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Issue a short-lived opaque session in a secure HttpOnly same-site cookie. Resolve server-side role, workspace and generation before parsing record identity. |
| Core behavior | For this matrix, exercise a permitted scoped draft update. Reject injected reviewer fields, foreign records and expired sessions. Require approved origin and CSRF protection for cookie writes. |
| Result and integration | Rotate on reset, invalidate outstanding tokens and apply identical checks to replay, export and direct API calls. |
| Persistence or local state | Partition business keys by workspace and check membership in the query. Persist only a token digest and expiry. Redact headers from logs. |

Use these boundaries within `apps/api/src/server.ts and adapters/persistence/src`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F04](../../../modules/D00-foundation/D00-F04-local-environment/README.md), [D00-F06](../../../modules/D00-foundation/D00-F06-domain-architecture/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D00-F05](../../../modules/D00-foundation/D00-F05-cloud-environment/README.md), [D01-F02](../../../modules/D01-studio/D01-F02-application-shell/README.md), [PG-02.1](../../../modules/D03-machine-intelligence/PG-02.1-machine-registry/README.md), [PG-04.1](../../../modules/D04-operational-governance/PG-04.1-policy-studio/README.md), [PG-09.1](../../../modules/D08-evidence-authorization/PG-09.1-evidence-ledger/README.md), [D08-F07](../../../modules/D08-evidence-authorization/D08-F07-audit-history/README.md), [D09-F06](../../../modules/D09-ai-intelligence/D09-F06-ai-evaluation-provenance/README.md), [PG-17.2](../../../modules/D10-product-assurance/PG-17.2-security-verification/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**guest → scoped → rotated or expired**

On `SESSION_EXPIRED` stop at the last reliable state. Drop private projections immediately. Recreate a guest namespace only after user confirmation and never automatically replay a previous write. Do not infer a later transition from a button click.

## Security and lifecycle

Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing. Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target.

Drop private projections immediately. Recreate a guest namespace only after user confirmation and never automatically replay a previous write.
