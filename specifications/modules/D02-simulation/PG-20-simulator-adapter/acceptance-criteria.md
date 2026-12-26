# PG-20 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F018-01 | TS-F018-01 | Two same-seed runs yield identical categorical events and poses within recorded tolerance. | Compare worker event streams, peak memory and asset loading on Amplify preview. |
| AC-F018-02 | TS-F018-02 | WASM load failure yields a labeled fallback or unavailable state without authoritative evidence. | Compare seed 17 and two additional seeds against the free trajectory formula and measured stop contact. Block the worker import, retry and count remaining listeners. |
| AC-F018-03 | TS-F018-03 | Compare 2 seconds of simulated progression against recorded adapter tolerance. Require the same ordered events, explicit degraded source on failure and no active worker after disposal. | Use seed 17, 20 ms steps and 100 ticks. Run once headless and once with rendering throttled. Then block the worker asset. |
| AC-F018-04 | TS-F018-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F018-05 | TS-F018-05 | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. Compare 2 seconds of simulated progression against recorded adapter tolerance. Require the same ordered events, explicit degraded source on failure and no active worker after disposal. | Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event. |
| AC-F018-06 | TS-F018-06 | Terminate partially opened workers, preserve the last accepted cursor and display Retry or a clearly marked fixture. Reopen under a fresh generation. | Compare seed 17 and two additional seeds against the free trajectory formula and measured stop contact. Block the worker import, retry and count remaining listeners. Use seeds 17, 42 and 73 with three repeats per seed for stochastic behavior. Compare ordered discrete events, model version and normalized pose tolerances. After ten disposal cycles require no orphaned workers. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-20-C01 | scene=free-slide, ticks=100, stepMs=20 | frames=101, timeMs=2000, contact=false |
| PG-20-C02 | scene=free-slide, ticks=37, stepMs=20 | frames=38, timeMs=740, contact=false |
| PG-20-C03 | scene=stop-contact, ticks=100, stepMs=20 | frames=101, timeMs=2000, contact=true |
| PG-20-C04 | scene=free-slide, ticks=0, stepMs=20 | frames=1, timeMs=0, contact=false |

Run fixed reporting steps independently of rendering. Read contact from the engine and return actual observations. The probe at 37 ticks stops early and must remain inconclusive. Ignore obsolete generations, dispose on failure or exit and preserve the terminal cutoff. The existing scripted Lab must stay visibly separate from measured results. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
