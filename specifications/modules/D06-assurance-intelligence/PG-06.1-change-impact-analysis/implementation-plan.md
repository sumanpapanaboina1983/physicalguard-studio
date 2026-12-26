# PG-06.1 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-06.1`. Inspect `packages/assurance/src/ImpactWalker.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Create two paths from the controller to RT-2 plus an unrelated camera node. Mark one edge predicate unknown. Assert the following independently. Deduplicate RT-2 while keeping both explanations. Broaden checks for the unknown path. Retain independent camera evidence only where applicability is proven.

## 2 · Implement the domain boundary

1. Seed a queue from added, changed and removed component revisions. Traverse the old graph for deletions and the candidate graph for additions. Match predicates against the target context.
2. Use visited keys including node revision and scope. Retain predecessor edges for explanations even when a target is already visited. Unknown predicates propagate potential impact and require broader verification.
3. Index by source digest, target digest, graph and rule revision. Cap displayed path expansion, never silently truncate required dependencies.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Return sorted affected and uncertain sets with reproducible source paths. The camera flag here represents a separate direct controller dependency. Distinguish a specific impact from broader test coverage. S06 · #assurance in js/views-trust.js V.assurance, V.impact, V.asm and V.asmEdit. Use the existing graph, list, versioned assumption form and node inspector. Open Assurance, select AS-04, switch between affected and all, then follow a linked test and return by keyboard.

Connect a test driver at `tests/drivers/PG-06.1.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Construct a diamond with two paths to RT-2, then remove one edge and compare reverse traversal to the manually enumerated target set.

## 4 · Close the failure path

Unknown edge condition propagates uncertainty and requests broad coverage. Mark the uncertain branch, expand verification and refuse a narrower claim until the predicate is resolved. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-06.1`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare visited IDs against hand-labeled controller and unrelated-component changes. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
