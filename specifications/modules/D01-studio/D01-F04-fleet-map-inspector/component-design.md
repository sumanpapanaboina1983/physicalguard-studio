# FleetInspector · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Resolve the selected physical identity and active configuration separately. Filter incoming poses by robot, stream epoch and revision before projection. |
| Core behavior | Refresh marker, planned route, legend and inspector in one update. Preserve the other machine’s mission and never infer a new robot from a configuration fork. |
| Result and integration | On missing or stale telemetry expose last-seen time and unknown current position. Recenter only on explicit follow or selection. |
| Persistence or local state | Store per-robot last frame and active selection within the workspace generation. Clear stale focus and cached trails on reset. |

Use these boundaries within `apps/studio/js/views.js with apps/bridge for new integrations`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D01-F03](../../../modules/D01-studio/D01-F03-simulation-workspace/README.md), [PG-07](../../../modules/D02-simulation/PG-07-virtual-warehouse/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D01-F07](../../../modules/D01-studio/D01-F07-command-center/README.md), [RT-01](../../../modules/D05-runtime-intelligence/RT-01-fleet-telemetry/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**selected → awaiting sample → current or stale**

On `SAMPLE_MISMATCH` stop at the last reliable state. Keep the current robot selected, clear the current pose and wait for its own fresh frame. Do not infer a later transition from a button click.

## Security and lifecycle

Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently. A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries.

Keep the current robot selected, clear the current pose and wait for its own fresh frame.
