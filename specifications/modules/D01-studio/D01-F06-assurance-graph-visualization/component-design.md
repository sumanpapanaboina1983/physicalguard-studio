# GraphInspector · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Resolve a scoped graph revision and stable node IDs. Render the affected subgraph and a parallel ordered relationship list from the same result. |
| Core behavior | Selecting a node highlights incoming and outgoing relationships, displays source facts and makes linked retests reachable by keyboard. |
| Result and integration | Switching visual modes preserves selection. On missing edges surface uncertainty with a re-evaluation action and never imply an unaffected result. |
| Persistence or local state | Remember selected node, expansion state and scope as view state only. Cap visual expansion independently from full impact evaluation. |

Use these boundaries within `apps/studio/js/views-trust.js with apps/bridge for new integrations`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D01-F02](../../../modules/D01-studio/D01-F02-application-shell/README.md), [PG-06.1](../../../modules/D06-assurance-intelligence/PG-06.1-change-impact-analysis/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D01-F08](../../../modules/D01-studio/D01-F08-guided-demo/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**focused → expanded → linked evidence → restored**

On `GRAPH_UNAVAILABLE` stop at the last reliable state. Open the equivalent relationship list at the selected ID. Retain unknown-edge warnings in both modes. Do not infer a later transition from a button click.

## Security and lifecycle

Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently. A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries.

Open the equivalent relationship list at the selected ID. Retain unknown-edge warnings in both modes.
