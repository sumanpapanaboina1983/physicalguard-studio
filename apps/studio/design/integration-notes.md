# Connecting a real simulator

Write an adapter that returns the same record as `PG.produce` in `js/runs.js`, or a `pg-run/1` file for the importer (Lab, Import a recording). Save any run from the Lab to get a complete sample.

| Part | Fields |
|---|---|
| Source | `format`, `origin`, `adapter`, `evaluator` |
| Frame | x metres east, z metres south, heading in radians, 0 is east, clockwise |
| Scope | machine, configuration, controller, site, environment, mission, policy, controlMode, seed |
| Observation | `seq`, `timeMs`, `x`, `z`, `headingRad`, `arm`, `armYaw`, `speed`, `cargo`, `latch` 0 to 1 or null, `zone` |
| Event | `timeMs`, `type` (proposal, decision, execution, effect, cargo, terminal), `proposalId`, `action`, `verdict`, `enforced`, `text` |
| Terminal | `state`, `cutoffMs`, `reason` |

- `latch: null` means not observed. The evaluator then answers inconclusive.
- The evaluator reads observations and events. It does not use the version to decide an outcome.
- MuJoCo in the browser is the first candidate, untested. Run that test outside this prototype.

## Replace, do not reuse as trusted logic
`decide`, `evaluateRec`, `applies`, `checks`, `standing`, `issue`, `selection`, the benchmark labels and browser state. These belong on a trusted server, with real signatures, identity and concurrency control.
