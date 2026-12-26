# PG-22 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F021-01 | TS-F021-01 | Editing Warehouse A to B creates a new identifier while the original plan remains retrievable. | Compare serialized before and after states and both plan renderings. |
| AC-F021-02 | TS-F021-02 | Negative zone size, off-map target or unknown asset prevents save and selects the invalid field. | Edit only the site and reopen both snapshots in plan view. Confirm coordinates and digest of the earlier snapshot are unchanged. |
| AC-F021-03 | TS-F021-03 | First edit flags width with no new snapshot. Fixed input produces one new ID. Load both versions and confirm A’s geometry never changed. | Clone Warehouse A. Change site to B and set a zone width to −1 m. Correct the width and save twice using one request key. |
| AC-F021-04 | TS-F021-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F021-05 | TS-F021-05 | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. First edit flags width with no new snapshot. Fixed input produces one new ID. Load both versions and confirm A’s geometry never changed. | Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event. |
| AC-F021-06 | TS-F021-06 | Keep the unsaved draft, focus the offending dimension, recalculate bounds and require an explicit new save. | Edit only the site and reopen both snapshots in plan view. Confirm coordinates and digest of the earlier snapshot are unchanged. Use seeds 17, 42 and 73 with three repeats per seed for stochastic behavior. Compare ordered discrete events, model version and normalized pose tolerances. After ten disposal cycles require no orphaned workers. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-22-C01 | widthM=2, inBounds=true, knownAsset=true | saved=true, reason=clear |
| PG-22-C02 | widthM=0, inBounds=true, knownAsset=true | saved=false, reason=width |
| PG-22-C03 | widthM=-1, inBounds=true, knownAsset=true | saved=false, reason=width |
| PG-22-C04 | widthM=1, inBounds=false, knownAsset=true | saved=false, reason=bounds |
| PG-22-C05 | widthM=3, inBounds=true, knownAsset=false | saved=false, reason=asset |

Compute a human-readable diff of site, target, boundary and seed. Highlight invalid fields and render a non-authoritative preview. On Save validate again at the server with parent revision. Insert a new snapshot and return the diff and ID. Discard draft leaves the baseline untouched. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
