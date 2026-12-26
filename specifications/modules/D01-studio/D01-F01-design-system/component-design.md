# TokenTheme · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Inventory current tokens and map decision state to semantic text and icon before applying colors. Keep v1 and v2 colors independent of approval status. |
| Core behavior | Apply the same badge function to cards, table rows, graph legend and reviewer header. Reserve label space with the fallback font. |
| Result and integration | Give decorative glyphs no duplicate accessible name. At 200% zoom allow labels to wrap without hiding primary actions. |
| Persistence or local state | Use tokens.css and the existing UI helpers. No persisted business mutation. Snapshot stable computed style and accessible label samples. |

Use these boundaries within `apps/studio/css/tokens.css and apps/studio/js/ui.js with apps/bridge for new integrations`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F03](../../../modules/D00-foundation/D00-F03-project-scaffolding/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D01-F02](../../../modules/D01-studio/D01-F02-application-shell/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**semantic state → token lookup → visible badge**

On `FONT_UNAVAILABLE` stop at the last reliable state. Use the local fallback stack, reflow the chip and preserve its text label and accessible name. Do not infer a later transition from a button click.

## Security and lifecycle

Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently. A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries.

Use the local fallback stack, reflow the chip and preserve its text label and accessible name.
