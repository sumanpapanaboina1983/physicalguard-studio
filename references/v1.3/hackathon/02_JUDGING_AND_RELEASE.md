# Judging traceability and release gates

Four equally weighted criteria from the AWS competition page (see 01_COMPLIANCE). All thresholds below are internal proposed targets, not official cutoffs. Score each 0–25 using actual evidence (0 absent, 10 partial, 20 strong, 25 exceptional). Target 90/100 and at least 20 per criterion; never override failed eligibility or safety gates.

| ID | Criterion | Evidence required |
|---|---|---|
| J01 | Innovation (25%) | Capability/permission distinction, assumption graph, selective validation, scoped passport; deployed Amplify integration and architecture rationale |
| J02 | Execution (25%) | Clean public UX, isolation, persistence, error recovery, browser QA, clean clone and README |
| J03 | Impact (25%) | Named warehouse safety/quality engineer, credible workflow, measured validation savings without missed impacted tests, honest cost |
| J04 | Storytelling (25%) | Live guided journey, actual demo video, compelling article with genuine learning |

## Release gates

- G0: W-00 proof and public shell; W0 architecture and simulator feasibility verified. Keep cloud-independent core; Amplify hosts the experience and trusted backend boundaries.
- G1: Core domain contracts, deterministic fixtures, graph and policy invariants verified; no stale authorization or forged evidence accepted.
- G2: Complete P0 guided journey with independent evaluator; repeat in two isolated sessions and test reset, stale review and expired evidence. Candidate held while unchanged baseline retains valid scope.
- G3: Compare selective vs full regression, document misses and costs; no unsupported claims. Optional AI path only if genuine, bounded and safe; deterministic fallback labeled.
- G4: Independent judge usability review; target first experiment within 60 seconds, test desktop Chrome and responsive layout, disclose other browser limits. All P0 tests pass; optional P1 may be cut.
- G5: HC01–HC11 verified, mock judging reviewed, public URL and artifact links valid, no critical security findings. Maintain availability through judging; preserve rollback commit and review feedback during finalist window.

## Proposed delivery calendar

Dec 13–16 W-00/W0; Dec 17–23 domain foundation; Dec 24–29 lab/evidence; Dec 30–Jan 4 release gate and Studio; Jan 5–8 benchmarks and feasible P1-T; Jan 9–11 quality and docs; Jan 12–13 mock judging and submission assets; Jan 14 internal submit; Jan 15 contingency. Existing W0–W6 are dependency stages, not fixed week durations.
