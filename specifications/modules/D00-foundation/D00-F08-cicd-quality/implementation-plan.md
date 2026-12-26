# D00-F08 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D00-F08`. Inspect `.github/workflows/verify.yml and tools/check.mjs` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Run the pipeline against one failing assertion, an empty required suite and a corrected fixture on three temporary revisions. Assert the following independently. Only the last may reach a preview gate. Inspect each result for exact commit, suite name, actual count and a redacted failure attachment.

## 2 · Implement the domain boundary

1. Pin toolchain and dependency lock, use immutable installs and verify the tested commit equals the source revision. Treat missing suite reports as failed checks.
2. Run offline, feature, regression and browser suites as independent jobs with least privilege. Parse machine-readable counts and exit statuses even if another job fails.
3. Associate reports with commit, lock digest, environment and attempt. A prior green report cannot replace a failed rerun.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Evaluate promotion from required job results for the same commit. Publish sanitized reports only. Untrusted changes must never receive deployment credentials. CI / verification · tests and evidence. Exercise the actual app and keep internal reports outside public navigation. Run the documented job in a disposable checkout and inspect its machine-readable report and artifact links from a separate account or profile when applicable.

Connect a test driver at `tests/drivers/D00-F08.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Simulate an empty report returned with exit zero and a required suite reported as skipped. Both must keep preview promotion closed.

## 4 · Close the failure path

A failing assertion or empty required suite blocks promotion. Hold promotion. Rerun the complete required job for the current revision and keep the original failed report. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D00-F08`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Inspect the CI exit code on a deliberately failing temporary branch. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
