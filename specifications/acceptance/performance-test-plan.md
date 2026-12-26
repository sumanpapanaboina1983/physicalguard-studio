# Performance Test Plan

Record build, browser, CPU, screen, seed and network profile. Run five cold loads and ten warm runs. Capture first useful interaction, simulation step time, frame stalls, worker count, trace volume and dispose behavior after ten resets. Compare medians and ranges. Proposed targets are first experiment under 60 seconds for a new user and zero orphan workers after reset. Revisit frame targets after spike. Publish dated costs separately.

## Two measurement levels

Use the short protocol above on a development build. For PG-17.3 release measurements, use five warmups and at least 30 timed visits per fixed journey. Report failures separately. Compute p95 as the value at ordered position ceil(0.95 × n) using one-based indices. Do not average percentiles. Repeat the matched workload after any significant fix.

Test guest entry, first scene interaction, start and disposal, graph traversal and approval. Retain a measurement bundle with revision, route, environment, run index, elapsed milliseconds, success, sample source and meaningful error. Keep warm caches distinct from cold startup. Choose operating budgets in the feasibility decision before evaluating results.
