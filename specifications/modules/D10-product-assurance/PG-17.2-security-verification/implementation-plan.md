# PG-17.2 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-17.2`. Inspect `tests/security` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Run a permission matrix over guest A, guest B and scoped reviewer using fresh, expired and replayed decisions in a local test tenant. Assert the following independently. Only the assigned reviewer and valid fingerprint can commit. Reject foreign lookups without subject data. Inspect redacted audit entries for forbidden successes.

## 2 · Implement the domain boundary

1. Use only owned isolated synthetic fixtures. Seed eligible assessments with separate guest and reviewer roles. Define the expected access table independently from application permission code.
2. Exercise authenticated review, list, read, export and reset at the application boundary. This matrix projects the review action with valid reasons and acknowledgment.
3. Retain role labels, expected response category, observed counts and redacted correlation IDs. Never save credentials or full session headers.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Read committed counts from an independent test connection and inspect redacted audit reasons. Any denied operation returning a foreign object or committing approval blocks release. CI / verification · tests and evidence. Exercise the actual app and keep internal reports outside public navigation. Run the documented job in a disposable checkout and inspect its machine-readable report and artifact links from a separate account or profile when applicable.

Connect a test driver at `tests/drivers/PG-17.2.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Repeat the expired and cross-workspace reads during reset, then verify the original valid session can access only its own remaining records.

## 4 · Close the failure path

Cross-scope references, expired session and replayed approval cannot create decision or disclose records. Block promotion, protect diagnostic material and rerun both the denied and allowed paths after repair. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-17.2`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Check direct scoped store counts and redacted access logs after attempted writes. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
