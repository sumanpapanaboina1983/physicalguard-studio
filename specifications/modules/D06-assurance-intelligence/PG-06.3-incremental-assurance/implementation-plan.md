# PG-06.3 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-06.3`. Inspect `packages/assurance/src/IncrementalResolver.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Compute a cold assessment, change a single component, then calculate incremental and uncached results. Corrupt one dependency version in cache. Assert the following independently. Sorted required cases and reason sets match the cold calculation. Corruption forces recomputation or hold with no stale eligibility.

## 2 · Implement the domain boundary

1. Fingerprint rule, scenario, graph, context and evidence versions. Locate every reversed dependency of changed inputs and include time-sensitive expirations even without a version change.
2. Recompute the transitive affected closure, reuse only proven independent nodes and union mandatory invariants. Coverage uncertainty forces an exhaustive evaluation.
3. Save derived cache entries with their input digests and next expiry. Atomically replace a complete generation. Never trust a partially written cache.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

If the cold path is unavailable return hold. Compare incremental and cold outcomes in verification and disable reuse on disagreement. A cold run cannot cure missing proof by itself. S06 · #assurance in js/views-trust.js V.assurance, V.impact, V.asm and V.asmEdit. Use the existing graph, list, versioned assumption form and node inspector. Open Assurance, select AS-04, switch between affected and all, then follow a linked test and return by keyboard.

Connect a test driver at `tests/drivers/PG-06.3.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Run the same change sequence with and without a cache. Modify an evidence expiry without changing the controller, then corrupt a dependency digest.

## 4 · Close the failure path

Unknown dependency, mismatched version or corrupted cache forces full computation or hold. Invalidate derived entries, use the cold path and investigate every missing required test before enabling reuse. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-06.3`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Run independent cold traversal across permuted change sequences and compare decision reasons. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
