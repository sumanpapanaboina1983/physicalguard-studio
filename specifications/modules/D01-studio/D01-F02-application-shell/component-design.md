# StudioRouter · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Parse only known hashes and allowlisted tab parameters. Resolve session generation before loading selection. Never place bearer credentials in the URL. |
| Core behavior | Save a scoped origin descriptor with route, selected ID, filters, scroll anchor and focus. Restore after data resolves and abort superseded requests. |
| Result and integration | On invalid links show a safe recovery route. On expiry clear stale projections before prompting for a new workspace. |
| Persistence or local state | Use browser history for navigation descriptors and ephemeral workspace state for filters. Reset invalidates earlier restoration entries. |

Use these boundaries within `apps/studio/js/views.js with apps/bridge for new integrations`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D01-F01](../../../modules/D01-studio/D01-F01-design-system/README.md), [D00-F07](../../../modules/D00-foundation/D00-F07-security-configuration/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D01-F03](../../../modules/D01-studio/D01-F03-simulation-workspace/README.md), [D01-F06](../../../modules/D01-studio/D01-F06-assurance-graph-visualization/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**parsed → authorized → resolved → focused**

On `STALE_LINK` stop at the last reliable state. Clear inaccessible entity details and offer the nearest valid parent route. Restore focus to its heading. Do not infer a later transition from a button click.

## Security and lifecycle

Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently. A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries.

Clear inaccessible entity details and offer the nearest valid parent route. Restore focus to its heading.
