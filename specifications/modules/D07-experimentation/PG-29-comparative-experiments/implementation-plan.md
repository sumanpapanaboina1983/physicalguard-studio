# PG-29 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-29`. Inspect `packages/experiments/src/RemediationMatrix.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Compare a 3-second violating variant to a 6-second compliant one with identical coverage, then omit one mandatory observation. Assert the following independently. Only the compliant variant qualifies for ranking in the first pair. Incomplete comparisons display reasons and no preferred winner.

## 2 · Implement the domain boundary

1. Compare alternatives with a reviewed list of allowed input differences. Freeze goals, site, seed set, hardware class and coverage. Require complete measurements for both.
2. Eliminate violating variants before optimizing time or cost. In the matrix both meet measurement requirements and fast takes 3 s versus 6 s for slow. Only compliance and comparability vary.
3. Bind a report to both snapshot references and objective version. Store original units, sample counts and confidence notes. Do not overwrite earlier comparisons.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Display feasible alternatives, metric tradeoffs and excluded reasons. A suggested option opens a separate review and cannot issue approval. S10 · #lab → Validation → Benchmark in js/views-lab.js V.vBench with js/catalog.js. Pin the comparison scope and distinguish the demo catalog from real test timings. Open Lab, Validation, Benchmark. Inspect the frozen scope, both result columns and the details for one excluded or failed case.

Connect a test driver at `tests/drivers/PG-29.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Remove one mandatory case from the fastest alternative. Verify the comparison becomes unavailable instead of promoting a partly measured candidate.

## 4 · Close the failure path

Incomparable or incomplete coverage prevents ranking and never implies approval. Withhold the recommendation and link the missing measurements for each affected variant. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-29`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Recompute the feasible set directly from mandatory constraints and inspect exclusions. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
