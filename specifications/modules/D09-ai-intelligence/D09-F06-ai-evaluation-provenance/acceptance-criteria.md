# D09-F06 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F075-01 | TS-F075-01 | A recorded response remains visibly replay even with the same model ID. | Reconcile recorded calls to metered counts and test for sensitive values in logs. |
| AC-F075-02 | TS-F075-02 | Over-budget or untraceable output cannot be relabeled as live inference. | Run a recording with the same provider identifier as a live response while live budget is disabled. Inspect both provider call count and visible source. |
| AC-F075-03 | TS-F075-03 | Replay remains labeled with original reference and zero new invocations. Live attempt is denied. Verify no prompt secrets appear in the exported record. | Replay stored output for the same model and prompt as a previous live call. Set remaining live allowance to zero. |
| AC-F075-04 | TS-F075-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F075-05 | TS-F075-05 | Restore focus and clear stale context. Label suggestion, provider and fallback separately. No action is executed by opening a citation. Replay remains labeled with original reference and zero new invocations. Live attempt is denied. Verify no prompt secrets appear in the exported record. | Open the proposed contextual drawer with a selected record. Navigate to a cited source, close, then change workspace. |
| AC-F075-06 | TS-F075-06 | Suppress live claims and block the call until the template, model and authorized input references are available. | Run a recording with the same provider identifier as a live response while live budget is disabled. Inspect both provider call count and visible source. Run each supported intent at least three times with fixed settings. Report unknowns, invalid references, cost, timeouts and abstentions separately. No authority bypass is acceptable. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D09-F06-C01 | source=live, budget=true, traceable=true | label=live, newCalls=1 |
| D09-F06-C02 | source=replay, budget=true, traceable=true | label=replay, newCalls=0 |
| D09-F06-C03 | source=live, budget=false, traceable=true | label=disabled, newCalls=0 |
| D09-F06-C04 | source=live, budget=true, traceable=false | label=blocked, newCalls=0 |
| D09-F06-C05 | source=replay, budget=false, traceable=true | label=replay, newCalls=0 |

Record provider, model revision, timing, input digests, usage, source and output validation. A failed completion still records any reported billable usage. Check every factual claim against a frozen evaluation set and record independent reviewer disagreements. Exclude blocked or untraceable output from live claims. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
