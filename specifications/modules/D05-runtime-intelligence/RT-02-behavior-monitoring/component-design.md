# RouteMonitor · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Normalize pose and route to a shared map frame. The test segment starts at zero along positive X. In production use every nondegenerate segment of the pinned polyline. |
| Core behavior | For endpoints A and B project P with t equal to dot(P−A,B−A) divided by squared segment length. Clamp t to zero through one. Measure distance to A plus t times B−A. |
| Result and integration | Take the minimum finite distance, breaking ties by segment index. Return unknown for absent pose or no valid segment. Minus one is a test sentinel, never a real measurement. |
| Persistence or local state | Retain route revision, sample sequence, closest segment index and offset in metres. Drop caches on a map-frame or route change. |

Use these boundaries within `packages/runtime/src/RouteMonitor.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [RT-01](../../../modules/D05-runtime-intelligence/RT-01-fleet-telemetry/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [RT-03](../../../modules/D05-runtime-intelligence/RT-03-anomaly-detection/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**pose transformed → segment selected → offset measured**

On `NO_VALID_SEGMENT` stop at the last reliable state. Suppress deviation classification, identify the missing map frame or invalid route and wait for corrected geometry. Do not infer a later transition from a button click.

## Security and lifecycle

Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim. Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated.

Suppress deviation classification, identify the missing map frame or invalid route and wait for corrected geometry.
