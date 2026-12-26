# D00-F05 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F005-01 | TS-F005-01 | A second signed-out client loads the deployed shell, writes a harmless scoped record and reads only its own data. | Reopen from another network and compare returned build ID with deployment logs. |
| AC-F005-02 | TS-F005-02 | A host without trusted transaction support blocks authorization rollout even when static hosting works. | Simulate the four probe failures with a local transport. For HC04 and HC05 independently verify the real public URL and backend isolation while signed out. |
| AC-F005-03 | TS-F005-03 | B sees no marker. A recovers its value through the trusted API. Record the build ID, response codes and cleanup. A static page alone fails this check. | Load the exact preview in two fresh browser contexts. Put a unique marker in A. Read from B and then reload A. |
| AC-F005-04 | TS-F005-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F005-05 | TS-F005-05 | Verify a single shell, visible workspace and source indicator. Back restores the old selection only in the same generation. B sees no marker. A recovers its value through the trusted API. Record the build ID, response codes and cleanup. A static page alone fails this check. | Open the welcome screen in an isolated context. Use Explore and visit all six existing hashes. Re-enter with the guide and then reset. |
| AC-F005-06 | TS-F005-06 | Disable writes, verify the server boundary and restore a known build before checking reachability again. A static shell may still run as a demo. | Simulate the four probe failures with a local transport. For HC04 and HC05 independently verify the real public URL and backend isolation while signed out. Capture one clean run and one retry with a second local namespace. Record attempted writes and target identity with identifiers removed. Paid operations remain disabled when the applicable plan is unknown. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D00-F05-C01 | quota=true, publicReachable=true, trustedWrites=true, buildMatch=true | state=previewReady |
| D00-F05-C02 | quota=false, publicReachable=true, trustedWrites=true, buildMatch=true | state=quotaBlocked |
| D00-F05-C03 | quota=true, publicReachable=false, trustedWrites=true, buildMatch=true | state=unreachable |
| D00-F05-C04 | quota=true, publicReachable=true, trustedWrites=false, buildMatch=true | state=staticOnly |
| D00-F05-C05 | quota=true, publicReachable=true, trustedWrites=true, buildMatch=false | state=wrongBuild |

Deploy only with existing authorization. Verify revision stamp, signed-out access, application asset MIME types and a scoped create/read through two isolated clients. Disable authoritative paths if private transactions are unavailable. Restore the previous known-good revision on regressions and repeat the health test. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
