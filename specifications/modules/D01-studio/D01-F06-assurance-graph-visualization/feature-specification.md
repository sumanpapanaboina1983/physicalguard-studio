# D01-F06 · Assurance graph visualization · scope

## User and value

As the studio operator, I need to verify the following outcome before moving on.

> Selecting AS-04 highlights CAP-07, CTRL-03 and RT-2 with matching list IDs.

**FR-F015-01** — Extend layered layout with fit, pan, zoom, keyboard list, cause inspector and next validation action.

**BR-F015-01** — Unknown dependency has explicit text and a fallback action even if the graph fails.

## Walkthrough

1. Focus AS-04 from the required-tests list, toggle to all nodes and return by keyboard. Hide the canvas.
2. The linked list still contains the same affected nodes, explanatory edges and link to RT-2. Focus returns to the source row.
3. Compare AS-04 highlighted neighbors to the list, return from RT-2 and hide the canvas. Confirm focus and relationship direction remain intact.

A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Selecting a node highlights incoming and outgoing relationships, displays source facts and makes linked retests reachable by keyboard. Remember selected node, expansion state and scope as view state only. Cap visual expansion independently from full impact evaluation. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D01-F06-assurance-graph-visualization.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
