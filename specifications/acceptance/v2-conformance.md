# How v3 verifies each feature

The [implementation index](../implementation-index.md) ties each feature to a proposed operation, a small decision table, a focused Node test and a separate manual or integration review. Always distinguish structural integrity from behavior.

| Command | What passing establishes | What remains |
|---|---|---|
| `npm run check` | Original plan IDs, direct dependencies and the existing UI entry files are present | Source implementation |
| `npm run schemas -- PG-20` | Positive serializer examples conform to the supported schema subset. Extra, missing and null fields are detected | Production parsers, referential integrity and business logic |
| `npm run cases -- PG-20` | Typed example pairs match their independent answer file and criterion list | Whether a real driver can produce the observed results |
| `npm run test:feature -- PG-20` | A connected driver produces exactly the expected projection for each row | Complete execution, integration, human review and evidence |
| `npm run test:probes` | All currently connected local drivers pass their focused projections | Unconnected features stay open |
| `npm run test:known` | Four targeted regression checks pass on the current export | The broader product release gates |
| `npm run compliance` | Pre-entry proof references have the required fields | Proof content, current eligibility, actual deployment and owner submission |

Without a driver, the focused npm command returns 2 and the direct node test fails with a BLOCKED message. This is intentional. Use Node 24. No network or AWS profile is necessary to inspect the packet. Keep the driver deterministic and offline. The live integration and preview paths are separate.

## From an example to a working feature

1. Choose a feature in the implementation index. Check its prerequisites against code and test output. Review its original feature brief, packet README and Claude Code prompt. Treat proposed paths as suggestions. Existing code and verified behavior matter more than file names.
2. Read contracts/operation.d.ts, input.schema.json and result.schema.json. These describe a proposed internal operation. Where identity, time, permissions or session are involved, inject trusted values after authentication. Do not expose arbitrary internal fields to a client.
3. Read fixtures/cases.json. AC-04 uses a narrow, independent input and result projection. Design the mapping to the real behavior before writing code. Preserve the existing expected results unless an explicit requirement change is reviewed. Never import fixtures, expected output, tests or case IDs into the product.
4. Create tests/drivers/FEATURE-ID.mjs exporting a named async or synchronous function run(input). Pass in the small input, initialize isolated state, call the component, then project only observed result fields. See RT-02 for a straight-line geometry example and PG-16 for expansion of a test into reports. The test loader passes input only. Do not read expected-results.json in a driver.
5. Independently build the integration scenario under tests/integration using the full service, worker, transaction or view. Test a broken path before fixing it. A real consumer can be introduced later when the roadmap requires it. Record that gate pending and keep a controlled adapter test in the interim.
6. Add a real browser or operator test and an independent comparison. Paste observations into a copy of fixtures/review-template.json under the exact evidence path from features.json. Keep the original template untouched. A reviewer can inspect the record without importing implementation code.

## Status rules

The six criteria per feature cover positive behavior, failure behavior, an integrated example, projected examples, consumer verification and engineering verification. Use pending, passed, failed, blocked or justified not-applicable for individual checks. A module-level performance or consumer gate may depend on a later feature. Keep it pending until that path exists. Do not create circular dependencies by implementing an entire consumer inside a prerequisite. Disable incomplete optional functionality in release builds.

The starter drivers for D00-F01, PG-06.4, PG-10.1, PG-11.3, PG-16, PG-18.4, RT-02 and RT-03 demonstrate narrow decisions only. They do not implement authorization, deploy infrastructure or submit entries. Replace or expand these drivers when the domain code exists. PG-20 also has a MuJoCo slider driver. With 74 unconnected features in v3, a passing npm run verify is never a full-product pass.

## Traceability

[All criteria](v2-matrix.md) · [All decision examples](v2-cases.md) · [System scenarios](end-to-end-scenarios.md) · [Release gates](release-quality-gates.md)

The original F-number trace files preserve the two baseline checks per feature. Use the v2 matrix and packet for the additional four. The manifest format version remains independent of the kit version.
