# Acceptance Strategy

Trace original PG requirements to the decimal or D/RT slice, FR and BR, AC, TS and observed result. The matrix names planned test paths. Use one independent oracle for domain outcomes, a real storage test for atomicity and a signed-out browser for the judge path. Test failure before success, then repeat and reset. Release-critical criteria cannot be marked passed solely by a generated example.

## Selecting tests for a change

| Change | Minimum repeatable setup | Independent oracle | Expected artifacts |
|---|---|---|---|
| Pure domain decision | Input fixture and fixed clock, shuffled collection order | Hand-labeled expected reasons, checked without calling production selector | Input, output, diff and branch coverage |
| Persistence | Isolated store, migrations twice, simultaneous submissions and explicit rollback | Read records from a new session after completion | Row counts, versions and redacted audit |
| Simulation | Same snapshot and seed, distinct display rates, cancelled branch | Reference event order and measured numeric tolerances | Adapter version, trace and stopped frame |
| Studio | Fresh guest and second isolated browser context | Visible text, focus, selected scope and independently queried outcome | Playwright trace, snapshots and screenshots |
| AWS preview | Private operator checks followed by a clean signed-out visit | Actual build ID and server readback | Sanitized deployment, readiness and rollback evidence |

Use TS IDs for repeatable designs. Store edits to expected behavior separately from the implementation diff and obtain independent review of each changed expectation. Pending, blocked, failed and passed are distinct states.
