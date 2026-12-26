# DeviationDetector · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Use an explicit threshold of 1.50 m for the demo and exact unrounded samples. The conformance rows supply integer centimetres converted once to metres. |
| Core behavior | Open on the first strictly greater fresh sample. Update peak and last-seen during the same episode without producing extra findings. |
| Result and integration | Suspend inference on gaps, keep the open episode and require an observed recovery workflow. Never close solely because a sample disappeared. |
| Persistence or local state | Index episodes by robot, route, epoch and opening sequence. Persist the threshold revision and peak observation reference for replay. |

Use these boundaries within `packages/runtime/src/DeviationDetector.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [RT-02](../../../modules/D05-runtime-intelligence/RT-02-behavior-monitoring/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [RT-04](../../../modules/D05-runtime-intelligence/RT-04-intervention-management/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**normal → deviation detected → open → recovery checked**

On `TELEMETRY_GAP` stop at the last reliable state. Show unknown signal quality and preserve the prior incident. Require fresh measurements before resolving it. Do not infer a later transition from a button click.

## Security and lifecycle

Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim. Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated.

Show unknown signal quality and preserve the prior incident. Require fresh measurements before resolving it.
