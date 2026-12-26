# Feature judging traceability

Existing module specifications remain the functional authority; this matrix adds judge-facing evidence and acceptance checks. Optional work remains optional. All statuses planned.

| Feature | Module | Priority | Criteria | Demonstrable evidence | Additional acceptance check | Status |
|---|---|---|---|---|---|---|
| PG-01 | M01 | P0 | J01,J02 | Public Amplify shell and skill-linked commit | Fresh browser loads; offline core contract passes | Planned |
| PG-25 | M01 | P0 | J02 | Two private judge sessions | Cross-session access denied and reset isolated | Planned |
| PG-02 | M02 | P0 | J01,J03 | Versioned PAI-BOM comparison | Export validates against schema | Planned |
| PG-03 | M02 | P0 | J01,J03,J04 | New composite capability | Baseline/candidate diff matches fixture | Planned |
| PG-04 | M03 | P0 | J01,J03 | Capability versus permission rule | Same capability with differing site rule yields expected decisions | Planned |
| PG-23 | M03 | P0 | J01,J03,J04 | Enforced versus observe-only trace | Restricted action denied; legal action succeeds | Planned |
| PG-05 | M04 | P0 | J01,J03 | Assumption dependency chain | Graph trace links configuration to evidence | Planned |
| PG-06 | M04 | P0 | J01,J03,J04 | Impact and invalidation | Targeted result agrees with full fixture evaluation | Planned |
| PG-07 | M05 | P0 | J02,J04 | Working warehouse | Seeded mission runs from public URL | Planned |
| PG-19 | M05 | P0 | J02,J04 | Editable experiment | Judge changes candidate and runs mission | Planned |
| PG-20 | M05 | P0 | J01,J02 | Browser simulation adapter | Supported browser smoke test and ADR | Planned |
| PG-21 | M05 | P0 | J01,J04 | Controller provenance | Version and deterministic/learned status visible | Planned |
| PG-22 | M05 | P0 | J02,J04 | Mission/site edits | Changed input persists and affects run | Planned |
| PG-24 | M05 | P0 | J02,J03 | Trace replay | Replay labeled and matches recorded events | Planned |
| PG-08 | M06 | P0 | J01,J03 | Scenario regression | Independent oracle detects expected violation | Planned |
| PG-09 | M06 | P0 | J01,J03 | Evidence provenance | Tampered/expired evidence rejected | Planned |
| PG-16 | M06 | P0 | J01,J03 | Benchmark report | Full vs selected counts and misses measured | Planned |
| PG-26 | M06 | P1 | J01,J03 | Parallel experiment branches | If shipped, branch isolation verified | Planned |
| PG-29 | M06 | P1 | J01,J03 | Comparison matrix | If shipped, same inputs and comparable metrics | Planned |
| PG-10 | M07 | P0 | J01,J03,J04 | Candidate gate | Missing/stale evidence blocks approval | Planned |
| PG-11 | M07 | P0 | J01,J03,J04 | Scoped passport | Human review bound to exact snapshot | Planned |
| PG-12 | M08 | P0 | J02,J03 | Audit and command center | Refresh preserves state and reasons | Planned |
| PG-30 | M08 | P0 | J02,J04 | Guided journey | Independent judge completes flow | Planned |
| PG-13 | M09 | P1 | J01,J02 | Grounded copilot | If shipped, cites evidence and cannot approve | Planned |
| PG-14 | M09 | P1 | J01,J03 | CLI/CI gate | If shipped, headless fixture matches UI | Planned |
| PG-15 | M09 | P1 | J03 | Additional pack | If shipped, isolated reproducible scenarios | Planned |
| PG-27 | M09 | P1-T | J01,J04 | Live AI planner | If selected, genuine call and bounded fallback shown | Planned |
| PG-28 | M09 | P1-T | J01,J04 | Learned controller | If selected, licensed model provenance and actual inference | Planned |
| PG-17 | M10 | P0 | J02 | QA report | Security and deployed smoke suite passes | Planned |
| PG-18 | M10 | P0 | J02,J04 | Submission artifacts | HC01–HC11 verified and links reachable | Planned |
