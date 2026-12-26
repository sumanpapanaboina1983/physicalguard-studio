# ProposalReview · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Bind the proposed simulated pause to episode, robot, current state and expiration. Show the exact requested action, relevant telemetry and reason. |
| Core behavior | Check reviewer permission, proposal revision and authoritative clock. Record rejection or a single scoped approval. Proposal acceptance itself does not send a command. |
| Result and integration | Recheck validity in RT-05. Local protective stops remain independent events and cannot be suppressed by a rejection. |
| Persistence or local state | Persist proposal lifecycle and immutable reviewer receipt. Enforce one final decision per proposal revision with an idempotent retry key. |

Use these boundaries within `packages/runtime/src/ProposalReview.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [RT-03](../../../modules/D05-runtime-intelligence/RT-03-anomaly-detection/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [RT-05](../../../modules/D05-runtime-intelligence/RT-05-governed-command-gateway/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**suggested → reviewed → approved or rejected or expired**

On `PROPOSAL_EXPIRED` stop at the last reliable state. Close the old decision opportunity, refresh the incident and create a new proposal if still appropriate. Do not infer a later transition from a button click.

## Security and lifecycle

Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim. Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated.

Close the old decision opportunity, refresh the incident and create a new proposal if still appropriate.
