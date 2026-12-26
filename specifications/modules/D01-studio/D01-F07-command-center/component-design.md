# StatusOverview · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Request an overview for one scope and revision. Count physical machine IDs once, candidate states separately and incidents by active episode. |
| Core behavior | Apply the same filters to summaries and drill-down queries. Make each card open its contributing rows with return context. |
| Result and integration | Discard stale responses before changing counters. Use minus one only as the test sentinel for no render. Show unavailable metrics as unknown. |
| Persistence or local state | Cache summaries by workspace, filter and as-of revision. Invalidate on reset, review, incident transitions and new assessments. |

Use these boundaries within `apps/studio/js/views.js with apps/bridge for new integrations`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D01-F04](../../../modules/D01-studio/D01-F04-fleet-map-inspector/README.md), [D08-F07](../../../modules/D08-evidence-authorization/D08-F07-audit-history/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D01-F08](../../../modules/D01-studio/D01-F08-guided-demo/README.md), [PG-17.4](../../../modules/D10-product-assurance/PG-17.4-visual-accessibility/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**filter set → summary fetched → drill-down reconciled**

On `STALE_SUMMARY` stop at the last reliable state. Ignore the delayed revision and request the current scoped count without replacing it with zero. Do not infer a later transition from a button click.

## Security and lifecycle

Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently. A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries.

Ignore the delayed revision and request the current scoped count without replacing it with zero.
