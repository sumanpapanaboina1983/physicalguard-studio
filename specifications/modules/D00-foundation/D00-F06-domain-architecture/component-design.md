# CoreFacade · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Define immutable domain DTOs and inject clock, repository and simulator interfaces into packages/core. Keep the composition root separate from infrastructure policy. |
| Core behavior | Normalize snapshot and evidence references once. For the small boundary fixture all unrelated predicates are satisfied. Return reason codes without performing writes. |
| Result and integration | Invoke the same pure evaluation from Node and the Studio bridge. Keep presentation labels out of equality checks and reject dependencies on window, AWS or LLM packages. |
| Persistence or local state | Store example bytes and schema version in packages/contracts. Canonicalize object keys, preserve sequence order and never infer trust from a hash. |

Use these boundaries within `packages/core/src and packages/contracts/src`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F03](../../../modules/D00-foundation/D00-F03-project-scaffolding/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D00-F07](../../../modules/D00-foundation/D00-F07-security-configuration/README.md), [PG-20](../../../modules/D02-simulation/PG-20-simulator-adapter/README.md), [PG-04.2](../../../modules/D04-operational-governance/PG-04.2-policy-engine/README.md), [PG-05.1](../../../modules/D06-assurance-intelligence/PG-05.1-assurance-knowledge-graph/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**parse → normalize → evaluate → explain**

On `PORT_VIOLATION` stop at the last reliable state. Remove browser or AWS imports from the core and move them to the calling adapter. Recheck the same normalized fixture in both runtimes. Do not infer a later transition from a button click.

## Security and lifecycle

Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing. Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target.

Remove browser or AWS imports from the core and move them to the calling adapter. Recheck the same normalized fixture in both runtimes.
