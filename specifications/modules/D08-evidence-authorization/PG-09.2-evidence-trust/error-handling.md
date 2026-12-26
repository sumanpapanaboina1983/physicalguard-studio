# PG-09.2 · error and recovery

**Proposed diagnostic** — `UNTRUSTED_SOURCE`

Observed progression — located → provenance checked → suitability resolved.

## Failure to reproduce first

Valid digest alone or client-supplied verdict cannot confer sufficient trust. Reproduce absent EV-104. PG.reuse must resolve every referenced record at use time.

Remove EV-104 after an eligible read then refresh directly. Replace a verified observation with an identical untrusted fixture and compare the distinct blockers. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.

## Recovery sequence

1. Identify which part of the operation completed. Persist the assessment and evidence revision, never rewrite source provenance. Recheck on use to catch missing records and time-based expiry.
2. Explain the failed trust dimension and require a fresh verified observation. Never upgrade a browser declaration automatically.
3. Retry from a verified context. Neither can count as trusted proof. Preserve raw record labels, distinguish untrusted source from missing record and show the relevant gate reason.
4. Compare dimension outcomes to a hand-authored evidence table and the raw source. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
