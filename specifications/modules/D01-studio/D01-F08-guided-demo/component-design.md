# JourneyController · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Resolve the next chapter from observed application events. Use the existing guide buttons to trigger the same handlers as free exploration. |
| Core behavior | Add explicit pauses for first divergence, impact, benchmark and approval. Require a separate confirmation in the reviewer dialog. Chapter navigation alone has no authority. |
| Result and integration | After approval offer the Warehouse B challenge, a safe reset and a link back to original evidence. Allow replay without resubmission. |
| Persistence or local state | Keep guide position separate from domain state. Derive eligibility afresh on resume. Retain existing guide action names for automation. |

Use these boundaries within `apps/studio/js/views.js with apps/bridge for new integrations`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D01-F05](../../../modules/D01-studio/D01-F05-comparative-visualization/README.md), [D01-F06](../../../modules/D01-studio/D01-F06-assurance-graph-visualization/README.md), [PG-11.3](../../../modules/D08-evidence-authorization/PG-11.3-expiry-revocation/README.md), [PG-16](../../../modules/D07-experimentation/PG-16-benchmarking/README.md), [D01-F07](../../../modules/D01-studio/D01-F07-command-center/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-17.1](../../../modules/D10-product-assurance/PG-17.1-integrated-testing/README.md), [PG-17.4](../../../modules/D10-product-assurance/PG-17.4-visual-accessibility/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**welcome → guided work → review → site challenge**

On `CHAPTER_BLOCKED` stop at the last reliable state. Return to the first unmet requirement with its action. Never insert evidence to advance a scripted step. Do not infer a later transition from a button click.

## Security and lifecycle

Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently. A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries.

Return to the first unmet requirement with its action. Never insert evidence to advance a scripted step.
