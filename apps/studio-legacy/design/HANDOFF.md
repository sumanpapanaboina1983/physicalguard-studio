# Handoff notes for Claude Code

Status: round 1 design, NOT yet approved by the product owner. Treat the screenshots as references, not as approved visual baselines.

## Screens
| Screen | Route | Code | Blueprint | State |
|---|---|---|---|---|
| S01 Welcome | none | `V.welcome` | D01, D00 | Built |
| S02 Mission Control | `#mission` | `V.mission`, `V.timeline`, `V.inspector` | D02, D05 | Built |
| S03 Machines | `#machines` | `V.machines` | D03 | Built |
| S04 Experiment Lab | `#lab` | `V.lab` | D02, D07 | Built |
| S05 Policies | `#policies` | `V.policies` | D04 | Request tester and control binding. Rules are not editable |
| S06 Assurance | `#assurance` | `V.assurance`, `PG.graph` | D06 | Built |
| S07 Evidence and releases | `#evidence` | `V.evidence` and `V.ev_*` | D08 | Built |
| S08 Incident | inside S02 | incident card in `V.inspector` | D05 | No separate page |
| S09 Copilot | none | none | D09 | Deferred |

## Replace with real services
| Prototype | Replace with |
|---|---|
| `fixtures.js` | Machine registry, PAI-BOM, capability and evidence APIs |
| `trace()`, `sample()` | Simulator telemetry and recorded run traces. The 3D and 2D views only need pose, heading, arm, cargo and path per frame |
| `decide()` | Policy decision service |
| `evaluate()` | Independent experiment evaluator. Prototype outcomes are fixed by configuration, mission and control |
| `applies()`, `release()`, `graph()` | Assurance service. The browser must not be the authority for these |
| `approve-ok` in `app.js` | Authenticated reviewer action |
| Browser state `PG.S` | Server state plus event stream |

Do not carry the synthetic governance functions into production as trusted logic.

## Behavior to preserve
1. Capability and permission are always shown separately.
2. A failed attempt is never described as proof of inability.
3. Proposed, approved, sent and acknowledged are distinct command states. A rejected command never looks executed.
4. Observe-only runs never satisfy a required test. Inconclusive runs never count as a pass.
5. Eligible is not approved. Approval is disabled, with the reason shown, while any check is missing.
6. Forking never changes the baseline. A candidate is never counted as a second robot.
7. An open incident cannot be cleared by starting another mission. A route check on v1 clears it.
8. Status always has an icon and words, never color alone.
9. Demo data and replay are always labeled.

## Design tokens
Source of truth: `css/tokens.css`. Font: Archivo, using its width axis for headings and tight labels.
Baseline v1 is blue, candidate v2 is violet. Amber is reserved for "needs attention".

## Acceptance scenarios
- Complete the eight guided steps. v2 ends approved, v1 unchanged.
- Request the restricted mission on the floor: blocked, nothing sent.
- Inject the route fault, approve pause and return: the incident closes and v1 stays under review until the route check runs.
- Reject the pause: R-104 stops at the restricted fixture edge without entering.
- Stop an experiment early: evidence is recorded as inconclusive.
- Unbind CTRL-03 before approval: v2 returns to held.
- Reset: the original five evidence records, no candidate, no runs.

## Checked and not checked
Checked in headless Chromium: the guided journey, command rejection, early stop, replay and reset, plus layouts at 1440, 1280, 1024, 720 and 390 px wide.
Not checked: Safari, Firefox, physical phones, frame rate on real graphics hardware, screen readers, formal contrast audit.
No automated test suite is included.
