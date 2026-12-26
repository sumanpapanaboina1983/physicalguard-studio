# D01-F06 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F015-01 | TS-F015-01 | Selecting AS-04 highlights CAP-07, CTRL-03 and RT-2 with matching list IDs. | Compare keyboard traversal to the versioned edge list. |
| AC-F015-02 | TS-F015-02 | Unknown dependency has explicit text and a fallback action even if the graph fails. | Compare AS-04 highlighted neighbors to the list, return from RT-2 and hide the canvas. Confirm focus and relationship direction remain intact. |
| AC-F015-03 | TS-F015-03 | The linked list still contains the same affected nodes, explanatory edges and link to RT-2. Focus returns to the source row. | Focus AS-04 from the required-tests list, toggle to all nodes and return by keyboard. Hide the canvas. |
| AC-F015-04 | TS-F015-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F015-05 | TS-F015-05 | Match graph IDs to the accessible list. Describe the edge direction and invalidation reason in text. Preserve the selected scope. The linked list still contains the same affected nodes, explanatory edges and link to RT-2. Focus returns to the source row. | Open Assurance, select AS-04, switch between affected and all, then follow a linked test and return by keyboard. |
| AC-F015-06 | TS-F015-06 | Open the equivalent relationship list at the selected ID. Retain unknown-edge warnings in both modes. | Compare AS-04 highlighted neighbors to the list, return from RT-2 and hide the canvas. Confirm focus and relationship direction remain intact. After ten route changes count retained animation loops, listeners and canvas instances against baseline. Block duplicate subscriptions, clipped primary controls and lost keyboard focus. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D01-F06-C01 | node=AS-04, known=true, graphAvailable=true | view=graph, selected=AS-04 |
| D01-F06-C02 | node=AS-04, known=true, graphAvailable=false | view=list, selected=AS-04 |
| D01-F06-C03 | node=CTRL-03, known=true, graphAvailable=false | view=list, selected=CTRL-03 |
| D01-F06-C04 | node=missing, known=false, graphAvailable=true | view=unresolved, selected=none |

Selecting a node highlights incoming and outgoing relationships, displays source facts and makes linked retests reachable by keyboard. Switching visual modes preserves selection. On missing edges surface uncertainty with a re-evaluation action and never imply an unaffected result. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
