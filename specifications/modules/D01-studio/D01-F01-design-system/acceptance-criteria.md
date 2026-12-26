# D01-F01 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F010-01 | TS-F010-01 | Held, eligible and approved remain distinct without color at 200% zoom. | Compare computed styles and original mission capture with network fonts blocked. |
| AC-F010-02 | TS-F010-02 | A missing font must not hide labels or shift an action outside its panel. | Compare the same four states in grayscale at 390 and 1280 widths with network fonts unavailable. Traverse controls with visible focus. |
| AC-F010-03 | TS-F010-03 | Read three unique text labels in the accessibility tree. Tab to each linked action and confirm focus remains visible without horizontal page scroll. | Load a held, eligible and approved chip at 200% with remote fonts blocked and a grayscale screenshot. |
| AC-F010-04 | TS-F010-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F010-05 | TS-F010-05 | Verify a single shell, visible workspace and source indicator. Back restores the old selection only in the same generation. Read three unique text labels in the accessibility tree. Tab to each linked action and confirm focus remains visible without horizontal page scroll. | Open the welcome screen in an isolated context. Use Explore and visit all six existing hashes. Re-enter with the guide and then reset. |
| AC-F010-06 | TS-F010-06 | Use the local fallback stack, reflow the chip and preserve its text label and accessible name. | Compare the same four states in grayscale at 390 and 1280 widths with network fonts unavailable. Traverse controls with visible focus. After ten route changes count retained animation loops, listeners and canvas instances against baseline. Block duplicate subscriptions, clipped primary controls and lost keyboard focus. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D01-F01-C01 | status=held, missingFont=false | label=Held, icon=lock |
| D01-F01-C02 | status=eligible, missingFont=false | label=Eligible, icon=check |
| D01-F01-C03 | status=approved, missingFont=false | label=Approved, icon=seal |
| D01-F01-C04 | status=expired, missingFont=true | label=Expired, icon=clock |
| D01-F01-C05 | status=held, missingFont=true | label=Held, icon=lock |

Apply the same badge function to cards, table rows, graph legend and reviewer header. Reserve label space with the fallback font. Give decorative glyphs no duplicate accessible name. At 200% zoom allow labels to wrap without hiding primary actions. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
