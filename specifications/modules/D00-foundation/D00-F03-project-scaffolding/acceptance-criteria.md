# D00-F03 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F003-01 | TS-F003-01 | Clean checkout starts current welcome and runs the offline suite with no AWS profile. | Diff vendor bytes and count six original routes on clean clone. |
| AC-F003-02 | TS-F003-02 | A second initialization must leave edited source intact. | Start from paths containing spaces. Compare the original and edited working tree after a second initialization and exercise both welcome actions. |
| AC-F003-03 | TS-F003-03 | Neither pass replaces the comment. Compare counts of shell nodes and scripts against the original, then launch without AWS environment variables. | Record the digest of js/twin.js. Change one comment locally. Run bootstrap twice in a disposable checkout. |
| AC-F003-04 | TS-F003-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F003-05 | TS-F003-05 | Verify a single shell, visible workspace and source indicator. Back restores the old selection only in the same generation. Neither pass replaces the comment. Compare counts of shell nodes and scripts against the original, then launch without AWS environment variables. | Open the welcome screen in an isolated context. Use Explore and visit all six existing hashes. Re-enter with the guide and then reset. |
| AC-F003-06 | TS-F003-06 | Keep local modifications and show conflicting paths. Regenerate metadata in a disposable copy and merge only reviewed differences. | Start from paths containing spaces. Compare the original and edited working tree after a second initialization and exercise both welcome actions. Capture one clean run and one retry with a second local namespace. Record attempted writes and target identity with identifiers removed. Paid operations remain disabled when the applicable plan is unknown. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D00-F03-C01 | nodeMajor=24, existing=false, modified=false | action=initialize, writes=1 |
| D00-F03-C02 | nodeMajor=24, existing=true, modified=false | action=reuse, writes=0 |
| D00-F03-C03 | nodeMajor=24, existing=true, modified=true | action=preserve, writes=0 |
| D00-F03-C04 | nodeMajor=22, existing=false, modified=false | action=unsupported, writes=0 |

Prepare only missing workspace metadata in a temporary directory. Validate the welcome page and imports before atomic installation. Count metadata installs as writes. Reuse an intact tree, report local edits for manual merge, and retain vendor notices. Never rerun a frontend generator over Studio. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
