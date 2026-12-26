# Interactions
| Action | Needs | Effect | Can be undone |
|---|---|---|---|
| Create candidate | none | Adds v2, v1 unchanged | Discard until v2 is tested |
| Run experiment | v2 for v2 branches | Freezes scope, records run and evidence at the end | No |
| Stop | running | Stores the run up to the cutoff, inconclusive | No |
| Replay | stored run | Plays to the cutoff, records nothing | n/a |
| Save environment | valid draft | New environment ID, floor unchanged | Not deleted, only by reset |
| Bind CTRL-03 | v2 | Required for release | Unbind until v2 has a passport |
| Publish policy | valid, changed draft | New version, passports under review | Publish another version |
| Save assumption | valid, changed draft | New version, dependent passports under review | Save another version |
| Approve | all checks met, box ticked, review not stale | New passport with copied evidence | Revoke |
| Reject | reason | Decision recorded, same evidence cannot be resubmitted | New evidence reopens |
| Revoke | reason | Authorization ends | Only a new decision |
| Challenge condition | none | Standing recalculated | Put everything back |
| Approve or reject command | proposal pending | Sent and acknowledged, or nothing sent | No |
| Reset | confirmation | Original demo data | No |

Standing: Approved, Under review (a person has to look), Suspended (stop now), Revoked, Superseded.
Escape closes a dialog, then presenter mode, then full view. Space plays or pauses. Arrow keys change chapter while presenting.
