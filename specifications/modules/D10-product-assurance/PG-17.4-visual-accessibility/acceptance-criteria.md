# PG-17.4 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F079-01 | TS-F079-01 | All key actions remain reachable at 390 and 1280 widths with readable result labels. | Review each viewport and keyboard video manually with baseline IDs. |
| AC-F079-02 | TS-F079-02 | Clipping the decision action or dropping text alternatives fails review even with small image difference. | Clip the confirmation button in a disposable sample style and hide the status label. A small diff percentage must not hide either failure. |
| AC-F079-03 | TS-F079-03 | Each visible result has text. Focus returns after cancel. Attach screenshots before and after. A hidden confirmation button fails despite a small pixel difference. | At 390×844 and 1280×800, navigate from guide to approval by keyboard. Repeat with reduced motion and no WebGL. |
| AC-F079-04 | TS-F079-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F079-05 | TS-F079-05 | Verify a single shell, visible workspace and source indicator. Back restores the old selection only in the same generation. Each visible result has text. Focus returns after cancel. Attach screenshots before and after. A hidden confirmation button fails despite a small pixel difference. | Open the welcome screen in an isolated context. Use Explore and visit all six existing hashes. Re-enter with the guide and then reset. |
| AC-F079-06 | TS-F079-06 | Keep the approved baseline, fix the obstruction and recapture the same cursor and viewport for independent review. | Clip the confirmation button in a disposable sample style and hide the status label. A small diff percentage must not hide either failure. Rerun on an independent checkout or clean profile. Retain commit, environment, counts, failure traces and unknowns. No mandatory assertion may be skipped silently. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-17.4-C01 | width=390, reachable=true, labels=true, focus=true | verdict=pass |
| PG-17.4-C02 | width=1280, reachable=true, labels=true, focus=true | verdict=pass |
| PG-17.4-C03 | width=390, reachable=false, labels=true, focus=true | verdict=fail |
| PG-17.4-C04 | width=1280, reachable=true, labels=false, focus=true | verdict=fail |
| PG-17.4-C05 | width=720, reachable=true, labels=true, focus=false | verdict=fail |

Use keyboard navigation and role queries to test focus order, cancellation, contrast, text alternatives and reduced motion. Inspect bounding rectangles for overlap or clipping. Compare pixels only against a reviewed baseline for the same platform. Independent reviewer resolves intentional changes. Missing screenshots or manual sign-off leave the overall gate open. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
