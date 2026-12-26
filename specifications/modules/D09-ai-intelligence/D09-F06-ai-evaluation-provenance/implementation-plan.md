# D09-F06 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D09-F06`. Inspect `packages/advisory/src/ModelRunRegister.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Replay stored output for the same model and prompt as a previous live call. Set remaining live allowance to zero. Assert the following independently. Replay remains labeled with original reference and zero new invocations. Live attempt is denied. Verify no prompt secrets appear in the exported record.

## 2 · Implement the domain boundary

1. Resolve source explicitly and validate input references, template revision and budget before any new model request. Replay reads a stored response without consuming live quota.
2. Record provider, model revision, timing, input digests, usage, source and output validation. A failed completion still records any reported billable usage.
3. Persist redacted append-only receipts linked to feature, scope, run and provider request ID. Remove prompt text and tokens from regular logs.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Check every factual claim against a frozen evaluation set and record independent reviewer disagreements. Exclude blocked or untraceable output from live claims. S09 · Planned contextual drawer inside js/views.js V.shell. No Copilot screen is included. Use packages/advisory and adapters/ai. Expose citations and keep actions advisory. Open the proposed contextual drawer with a selected record. Navigate to a cited source, close, then change workspace.

Connect a test driver at `tests/drivers/D09-F06.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Run a recording with the same provider identifier as a live response while live budget is disabled. Inspect both provider call count and visible source.

## 4 · Close the failure path

Over-budget or untraceable output cannot be relabeled as live inference. Suppress live claims and block the call until the template, model and authorized input references are available. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D09-F06`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Reconcile recorded calls to metered counts and test for sensitive values in logs. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
