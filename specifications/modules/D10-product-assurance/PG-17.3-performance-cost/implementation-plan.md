# PG-17.3 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-17.3`. Inspect `tests/performance` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Use five warmups and 30 measured visits for a fixed route on one documented device. Remove the billing export in a second report. Assert the following independently. Show count, p50 and p95 with raw samples and units. Missing cost remains unknown. Keep billed usage and local resource estimates in separate columns.

## 2 · Implement the domain boundary

1. Freeze the device profile, network, revision and workload. Separate cold-start samples from five warmups and at least 30 subsequent measured journeys.
2. Preserve raw failures, elapsed milliseconds, peak workers, cleanup counts and asset bytes. Compute p50 and nearest-rank p95 per platform without mixing runs.
3. Write a raw sample file, environment manifest, calculation script version and sanitized billing reference. Exclude warmups from distributions and preserve failed attempts separately.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Reconcile dated provider usage, credits and currency by service. Missing billing remains unknown. A leaked worker fails this check regardless of speed. Operator runbook · infrastructure and evidence/deployment-verification. Surface only user-relevant availability or fallback in V.shell. Capture one operator workflow with a successful receipt and another with an unavailable dependency. Inspect the existing user-facing fallback where relevant.

Connect a test driver at `tests/drivers/PG-17.3.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. For samples numbered 1 through 30 milliseconds require nearest-rank p95 of 29 ms. Remove billing and compare the same run without implying zero cost.

## 4 · Close the failure path

Missing billing data is unmeasured. Unbounded workers or quota overrun fails the gate. Label missing figures unmeasured, retain all raw observations and rerun the same workload on the pinned environment. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-17.3`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Recalculate medians and totals from retained samples and dated billing view. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
