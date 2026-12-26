# PG-18.2 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F081-01 | TS-F081-01 | Another reader reproduces the local fixture and identifies where synthetic observations originate. | Run commands from an empty directory and reconcile third-party assets with notices. |
| AC-F081-02 | TS-F081-02 | Missing license clearance, private dependency or secret in example blocks public release. | Disable all local profiles and try the documented offline path from a directory with spaces. Compare every required asset to the redistribution inventory. |
| AC-F081-03 | TS-F081-03 | Record commands and observed welcome screen. Reader must distinguish offline checks from live proof and locate vendor notices before public release. | Have another person extract a clean archive with no profile, follow only README and identify the synthetic decision source. |
| AC-F081-04 | TS-F081-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F081-05 | TS-F081-05 | Proof must match the stated revision. An inaccessible link stays pending. No extra Studio screen is needed. Record commands and observed welcome screen. Reader must distinguish offline checks from live proof and locate vendor notices before public release. | Review the local artifact from a clean checkout, then open any public links in a signed-out context appropriate to their audience. |
| AC-F081-06 | TS-F081-06 | Correct the missing step or notice and repeat from a clean checkout with a different reader. | Disable all local profiles and try the documented offline path from a directory with spaces. Compare every required asset to the redistribution inventory. Rerun on an independent checkout or clean profile. Retain commit, environment, counts, failure traces and unknowns. No mandatory assertion may be skipped silently. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-18.2-C01 | cleanStart=true, notices=true, privateDependency=false | publish=true, reason=clear |
| PG-18.2-C02 | cleanStart=false, notices=true, privateDependency=false | publish=false, reason=startup |
| PG-18.2-C03 | cleanStart=true, notices=false, privateDependency=false | publish=false, reason=licenses |
| PG-18.2-C04 | cleanStart=true, notices=true, privateDependency=true | publish=false, reason=private |

Inventory source, fonts, models, screenshots, licenses and attribution. Remove private artifacts, unapproved assets, machine-specific links and identifiers. Have another reader run the documented path from an empty directory and explain source fidelity. Repair undocumented prerequisites and repeat before requesting public release. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
