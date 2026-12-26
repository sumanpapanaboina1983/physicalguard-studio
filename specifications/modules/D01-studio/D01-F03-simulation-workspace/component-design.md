# TwinViewport · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Subscribe once to a read-only frame cursor. Convert metres and heading into renderer coordinates in one shared transformation with a fixed map origin. |
| Core behavior | Mount a single active rendering surface. Preserve camera target and frame when toggling views, resizing or handling context loss. |
| Result and integration | Publish time, cargo and event in adjacent text. Dispose animation callbacks and scene resources before replacing a renderer. |
| Persistence or local state | Keep camera and active renderer local to the viewport. Read poses only from the trace adapter. Neither renderer advances authoritative time. |

Use these boundaries within `apps/studio/js/views.js with apps/bridge for new integrations`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D01-F02](../../../modules/D01-studio/D01-F02-application-shell/README.md), [PG-20](../../../modules/D02-simulation/PG-20-simulator-adapter/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D01-F04](../../../modules/D01-studio/D01-F04-fleet-map-inspector/README.md), [D01-F05](../../../modules/D01-studio/D01-F05-comparative-visualization/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**subscribed → rendered → switched → disposed**

On `WEBGL_LOST` stop at the last reliable state. Unmount the old renderer and draw the same accepted frame in plan view. Restore the twin only after an explicit retry. Do not infer a later transition from a button click.

## Security and lifecycle

Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently. A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries.

Unmount the old renderer and draw the same accepted frame in plan view. Restore the twin only after an explicit retry.
