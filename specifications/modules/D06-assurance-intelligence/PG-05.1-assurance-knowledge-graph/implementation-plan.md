# PG-05.1 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-05.1`. Inspect `packages/assurance/src/DependencyGraph.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Build controller → AS-04 → RT-2 → decision. Add an edge from decision back to the controller in the dependency relation. Assert the following independently. Traversal visits each once. Reject the invalid cycle before commit. Confirm the existing valid path remains available through the linked list.

## 2 · Implement the domain boundary

1. Create versioned nodes for components, capabilities, assumptions, scenarios, proof and decision. Orient dependency edges from prerequisite to dependent. Maintain relation-specific type allowlists.
2. Resolve endpoint versions in scope and validate required dependency edges for cycles using an iterative traversal. Exclude descriptive cross-links from dependency ordering.
3. Store nodes by scope, kind, entity and revision. Store graph head with generation and edge-set digest. Never overwrite a graph referenced by an assessment.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Publish immutable forward and reverse adjacency lists sorted by stable ID. Preserve the previous graph on any rejected edge. S06 · #assurance in js/views-trust.js V.assurance, V.impact, V.asm and V.asmEdit. Use the existing graph, list, versioned assumption form and node inspector. Open Assurance, select AS-04, switch between affected and all, then follow a linked test and return by keyboard.

Connect a test driver at `tests/drivers/PG-05.1.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Add a descriptive reference back to an earlier claim and a separate dependency cycle. Reject the dependency cycle while preserving safe traversal of descriptive links.

## 4 · Close the failure path

Reject dangling edges, incompatible types and unsupported dependency cycles. Return the cycle path, preserve the previous graph and allow the author to repair the dependency. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-05.1`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare forward and reverse reachability with a manually enumerated graph. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
