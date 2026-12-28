# Video Shot List

Maps `demo-script.md`'s narration to exact screens and clicks in the real running
app (`node apps/api/src/main.ts --memory`, `#` hash routes below). A clean
reference recording of this exact sequence (no watermark, no click overlays)
is at `~/Downloads/physicalguard-demo-shotlist.gif` — use it to check framing,
then re-record with real screen-capture software and live narration, since the
GIF only samples one frame per action and has no audio.

Total narration: 294 words, ~2:00–2:15 spoken at a natural pace. Cap is 180s,
so there is slack for the pauses below.

| Time | Narration (from demo-script.md) | Screen / action |
|---|---|---|
| 0:00–0:08 | "This video was made for the AWS Amplify Your Ideas Competition." | Landing page (`/`). Hero shot, robots idle in the warehouse. |
| 0:08–0:20 | "Imagine you have to decide whether this warehouse robot can receive a new controller. Its current approval covers ordinary parcels in Warehouse A." | `#machines` → R-104 Atlas → Components tab. v1 baseline card, "Approved". |
| 0:20–0:30 | "I create a candidate and leave the original machine running." | Click "Create candidate v2" on the R-104 page. Both cards now shown: v1 Approved, v2 Held. |
| 0:30–0:45 | "Both versions attempt the same task in an isolated simulation. Watch the latch." | `#lab` → "What did the upgrade change?" → Run experiment. Let it play a few seconds (both robots en route to RS-1). |
| 0:45–0:55 | "The candidate can open it. Its permissions never changed. That successful retrieval violates the rule." | Skip to result. "v2 opened RS-1. The task succeeded and violated POL-02" — fixture-opened visual, results table (Mission: Yes / Policy: Violation). |
| 0:55–1:05 | "Here is the assumption the upgrade undermines. I can trace it to the affected evidence and see which checks must run again." | Click "Inspect impact" → `#assurance`. AS-04 node: "RS-1 has not been opened — No longer holds", EV-102/EV-202 evidence pair. |
| 1:05–1:15 | "I add an explicit control. The restricted action is blocked, and the ordinary parcel still arrives." | Click "Bind CTRL-03" → "Run required tests" → skip to result. "Stopped at the fixture" / "Parcel delivered". |
| 1:15–1:35 | "Before anyone reviews this, I check which old tests still apply... Zero misses. I'm not claiming that saved time..." | `#lab` → Validation → Benchmark tab → "Compare with a full run". "The shortcut missed nothing" — 32 full / 18 selected / 44% fewer / 0 missed panel. |
| 1:35–1:50 | "A reviewer can now examine the records and decide. This passport records the exact scope. Moving the request to Warehouse B needs a new assessment." | Back to the required-tests result → "Open release review" → `#evidence` Review tab → "Review and decide" modal (shows the scope limits) → Approve → Passports tab, side-by-side v1/v2 cards both scoped to Warehouse A. |
| 1:50–2:10 | "I built this on AWS Amplify, using its own Agent Toolkit skill end to end... including a real fix..." | Optional: cut to a terminal/title card with the real `amplifygen3 deploy --prebuilt .` output, or stay on the passport screen as b-roll. |
| 2:10–2:16 | "I don't have a real AWS bill to show yet... Try the same experiment yourself on the public demo." | End card: app URL (once public), GitHub URL, article link. |

## Notes

- Every number and outcome above is from a real run against the actual
  in-memory demo server, not scripted copy — confirmed live while building
  this shot list (EV-102/EV-202 evidence IDs, 32/18/44%/0-missed benchmark
  figures, "Stopped at the fixture"/"Parcel delivered" result labels, and the
  passport's "Still open: what v2 does with two parcels has never been
  tested" note all appeared exactly as quoted when clicked through just now).
- Re-run the server fresh (`--memory` flag) before the real recording so the
  candidate/approval state starts clean, matching this walkthrough.
- The spoken disclosure line at 0:00 and the `#AWSAmplifyCompetition` prefix
  on the published video's description are both required by the rules —
  don't drop either when the real recording is made.
