# PG-16 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-16`. Inspect `packages/experiments/src/compare.mjs and a separate BenchmarkHarness caller` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Use four passing reference cases A–D. Mark B and D affected. Select B and D, then select B alone with the same gate. Assert the following independently. First yields 2 of 4 and 50% fewer selected cases on this synthetic input. Second reports D missing and suppresses reduction. Do not promote fixture ratios to measured benefit.

## 2 · Implement the domain boundary

1. Freeze inputs and label affected cases independently. Run the unfiltered reference first and then the selector against the same snapshot. Preserve IDs, elapsed times and comparison cohorts.
2. Use packages/experiments/compare.mjs to compare results, missed affected cases, missed failures and gate agreement. Also verify independent proof reuse correctness and invariants outside that helper.
3. Keep raw per-case results, snapshot, labels and classifier revision. Persist separate repetitions and elapsed times. Demo numbers must be traceable to actual runs.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Calculate 100 times the count difference divided by the full count only when valid. The fixture uses minus one for suppressed output. Show unavailable in Studio. Never equate test-count reduction to time saved. S10 · #lab → Validation → Benchmark in js/views-lab.js V.vBench with js/catalog.js. Pin the comparison scope and distinguish the demo catalog from real test timings. Open Lab, Validation, Benchmark. Inspect the frozen scope, both result columns and the details for one excluded or failed case.

Connect a test driver at `tests/drivers/PG-16.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Force a missing affected passing case while both releases are held. Confirm the claim of reduction is suppressed despite identical gate status.

## 4 · Close the failure path

Remove one mandatory affected ID to force failure even if both gates held. Empty reference shows N/A. Suppress reduction, link the missed IDs and correct the selector. Rerun both branches with identical verified inputs. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-16`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Recalculate set differences and timing medians from raw exports without selector logic. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
