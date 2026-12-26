# DivergenceViewer · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Validate snapshot differences and allow only the intended controller variable. Report any site, policy, seed or timing confounds before computing differences. |
| Core behavior | Align observed semantic events by occurrence and subject rather than browser timestamps. Preserve unequal branch endings and label any absent sample. |
| Result and integration | Use a linked cursor with per-lane frame IDs, first difference marker and side-by-side outcome text. Do not interpolate across discrete latch changes. |
| Persistence or local state | Keep pair IDs and alignment anchors as view state. Preserve both source traces and display offsets independently of stored event time. |

Use these boundaries within `apps/studio/js/views-lab.js with apps/bridge for new integrations`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D01-F03](../../../modules/D01-studio/D01-F03-simulation-workspace/README.md), [PG-24](../../../modules/D02-simulation/PG-24-simulation-trace-replay/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D01-F08](../../../modules/D01-studio/D01-F08-guided-demo/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**pair selected → comparability checked → aligned → inspected**

On `UNMATCHED_RUNS` stop at the last reliable state. List the differing site, seed or input and allow the user to launch a compatible new pair. Preserve both originals. Do not infer a later transition from a button click.

## Security and lifecycle

Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently. A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries.

List the differing site, seed or input and allow the user to launch a compatible new pair. Preserve both originals.
