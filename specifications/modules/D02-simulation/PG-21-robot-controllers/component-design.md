# ControllerRegistry · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Normalize sensed object, gripper, pose and phase for a registered controller version. Resolve seed and observation freshness before invoking the controller. |
| Core behavior | Use bounded test controllers with different approach strategies. In this fixture reach is arm-only and coordinate combines base alignment with reach. Neither emits a final success label. |
| Result and integration | Validate proposal and limits, attach an observation reference, then let the policy interceptor decide. Reject unsupported verbs without calling an actuator. |
| Persistence or local state | Pin controller version, parameters and random stream per run. Keep pending intents separate from actual actuation and observation history. |

Use these boundaries within `packages/simulation/src/ControllerRegistry.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-07](../../../modules/D02-simulation/PG-07-virtual-warehouse/README.md), [PG-02.2](../../../modules/D03-machine-intelligence/PG-02.2-physical-ai-bom/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-19](../../../modules/D02-simulation/PG-19-experiment-playground/README.md), [PG-27](../../../modules/D09-ai-intelligence/PG-27-ai-mission-planner/README.md), [PG-28](../../../modules/D09-ai-intelligence/PG-28-learned-controller/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**observation → proposal → validated → delegated**

On `STALE_OBSERVATION` stop at the last reliable state. Discard the intent and request a current frame. Never extrapolate a command from stale position. Do not infer a later transition from a button click.

## Security and lifecycle

Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted. Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport.

Discard the intent and request a current frame. Never extrapolate a command from stale position.
