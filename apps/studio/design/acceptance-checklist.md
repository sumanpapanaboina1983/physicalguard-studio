# Acceptance
Run in headless Chromium with software rendering, December 25, 2026, against the packaged source. Reproduce with `tests/acceptance.py`.

| ID | What was checked | Result |
|---|---|---|
| A00.4 | passport evidence identical after rerun | Observed pass |
| A00.5 | missing reused record named | Observed pass |
| A00.6 | lost binding suspends; site B request leaves A intact | Observed pass |
| A00.7 | stopped run replays to its cutoff, mints nothing | Observed pass |
| A01.1 | two machines after fork | Observed pass |
| A01.2 | label, list and detail agree | Observed pass |
| A01.3 | manifest round trip, broken field named | Observed pass |
| A01.4 | unknown before discovery | Observed pass |
| A01.5 | discovered from observations | Observed pass |
| A01.6 | trace opens the run, filter kept | Observed pass |
| A02.1 | cancel changes nothing, save creates a snapshot; enlarged zone changes the decision | Observed pass |
| A02.2 | site B held, bad zone blocked | Observed pass |
| A02.3 | comparison label follows the inputs; all four presets reopen | Observed pass |
| A02.4 | finding and action above the fold at 1280x800 | Observed pass |
| A02.5 | latch state matches before and after, 2D and 3D | Observed pass |
| A02.6 | denial has no execution event; skip and playback agree | Observed pass |
| A03.1 | assumption filters the catalog, reuse explained | Observed pass |
| A03.2 | cancelled items stay not run; RT-1 alone leaves v2 held | Observed pass |
| A03.3 | missing sensor is inconclusive, unknown link selects all | Observed pass |
| A03.4 | 18 of 32 selected, none missed | Observed pass |
| A03.5 | omission named, savings hidden | Observed pass |
| A03.6 | benchmark leaves records alone | Observed pass |
| A04.1 | allow, deny, hold; draft inert, denial wins after publishing | Observed pass |
| A04.2 | invalid draft blocked, history kept; assumption edit is versioned and reopens v1 | Observed pass |
| A04.3 | chain complete, graph and list agree | Observed pass |
| A04.4 | each condition holds, stale review refused | Observed pass |
| A04.5 | cancel, reject and approve are distinct | Observed pass |
| A04.6 | scope, expiry and revocation behave separately | Observed pass |
| A04.7 | only a finished route check clears it, then a person confirms; reissued by a reviewer | Observed pass |
| A04.8 | rejected and expired proposals never run; Relay shows none of Atlas's incident | Observed pass |
| A04.9 | upgrade to reassessment in order, replay adds nothing | Observed pass |
| A05.1 | 13 clicks to finish, then reset | Observed pass |
| A05.2 | presenter at 1440x900, going back repeats nothing; Escape leaves presenter mode; presenter at 1280x800, going back repeats nothing; Escape leaves presenter mode | Observed pass |
| A05.3 | missing prerequisite explained; cannot skip an unfinished chapter | Observed pass |
| A05.4 | no outside requests | Observed pass |
| A05.5 | #mission; #machines; #lab; #policies; #assurance; #evidence | Observed pass |
| LAYOUT | 1440x900 no sideways scroll ; 1280x800 no sideways scroll ; 1024x768 no sideways scroll ; 720x960 no sideways scroll ; 390x844 no sideways scroll  | Observed pass |
| MOTION | camera cuts instantly with reduced motion | Observed pass |
| NO-3D | 2D plan without WebGL; parts list without WebGL | Observed pass |
| A00.1 to A00.3 | Source inspection of the active version before editing | Done by inspection, not a browser check |
| A05.6 | Unfinished items listed in HANDOFF.md | Done |

## Not tested
Safari, Firefox, real phones or tablets, frame rate on real graphics hardware, screen readers, 200% zoom, saving files inside the published artifact, an independent first-time visitor, a real 2:45 recording.
