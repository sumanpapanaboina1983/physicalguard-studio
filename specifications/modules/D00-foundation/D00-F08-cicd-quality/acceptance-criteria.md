# D00-F08 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F008-01 | TS-F008-01 | A clean checkout verifies a pinned revision and saves test counts. | Inspect the CI exit code on a deliberately failing temporary branch. |
| AC-F008-02 | TS-F008-02 | A failing assertion or empty required suite blocks promotion. | Simulate an empty report returned with exit zero and a required suite reported as skipped. Both must keep preview promotion closed. |
| AC-F008-03 | TS-F008-03 | Only the last may reach a preview gate. Inspect each result for exact commit, suite name, actual count and a redacted failure attachment. | Run the pipeline against one failing assertion, an empty required suite and a corrected fixture on three temporary revisions. |
| AC-F008-04 | TS-F008-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F008-05 | TS-F008-05 | Fail the job for missing or empty mandatory results. No internal pipeline screen belongs in the public app. Only the last may reach a preview gate. Inspect each result for exact commit, suite name, actual count and a redacted failure attachment. | Run the documented job in a disposable checkout and inspect its machine-readable report and artifact links from a separate account or profile when applicable. |
| AC-F008-06 | TS-F008-06 | Hold promotion. Rerun the complete required job for the current revision and keep the original failed report. | Simulate an empty report returned with exit zero and a required suite reported as skipped. Both must keep preview promotion closed. Capture one clean run and one retry with a second local namespace. Record attempted writes and target identity with identifiers removed. Paid operations remain disabled when the applicable plan is unknown. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D00-F08-C01 | locked=true, executed=8, failures=0, skippedMandatory=0 | promote=true, reason=clear |
| D00-F08-C02 | locked=false, executed=8, failures=0, skippedMandatory=0 | promote=false, reason=lock |
| D00-F08-C03 | locked=true, executed=0, failures=0, skippedMandatory=0 | promote=false, reason=empty |
| D00-F08-C04 | locked=true, executed=8, failures=1, skippedMandatory=0 | promote=false, reason=failed |
| D00-F08-C05 | locked=true, executed=8, failures=0, skippedMandatory=1 | promote=false, reason=skipped |

Run offline, feature, regression and browser suites as independent jobs with least privilege. Parse machine-readable counts and exit statuses even if another job fails. Evaluate promotion from required job results for the same commit. Publish sanitized reports only. Untrusted changes must never receive deployment credentials. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
