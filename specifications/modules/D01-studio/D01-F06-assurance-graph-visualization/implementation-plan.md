# D01-F06 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D01-F06`. Inspect `apps/studio/js/views-trust.js with apps/bridge for new integrations` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Focus AS-04 from the required-tests list, toggle to all nodes and return by keyboard. Hide the canvas. Assert the following independently. The linked list still contains the same affected nodes, explanatory edges and link to RT-2. Focus returns to the source row.

## 2 · Implement the domain boundary

1. Resolve a scoped graph revision and stable node IDs. Render the affected subgraph and a parallel ordered relationship list from the same result.
2. Selecting a node highlights incoming and outgoing relationships, displays source facts and makes linked retests reachable by keyboard.
3. Remember selected node, expansion state and scope as view state only. Cap visual expansion independently from full impact evaluation.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Switching visual modes preserves selection. On missing edges surface uncertainty with a re-evaluation action and never imply an unaffected result. S06 · #assurance in js/views-trust.js V.assurance, V.impact, V.asm and V.asmEdit. Use the existing graph, list, versioned assumption form and node inspector. Open Assurance, select AS-04, switch between affected and all, then follow a linked test and return by keyboard.

Connect a test driver at `tests/drivers/D01-F06.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Compare AS-04 highlighted neighbors to the list, return from RT-2 and hide the canvas. Confirm focus and relationship direction remain intact.

## 4 · Close the failure path

Unknown dependency has explicit text and a fallback action even if the graph fails. Open the equivalent relationship list at the selected ID. Retain unknown-edge warnings in both modes. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D01-F06`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare keyboard traversal to the versioned edge list. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
