# Components
| Component | Where | Notes |
|---|---|---|
| Button, icon button, segmented control | `PG.btn` | `data-act`, `data-arg`, pressed and disabled states |
| Status badge | `PG.badge(kind, text)` | ok, warn, hold, deny, unk, elig. Always icon and words |
| Version tag, evidence link, select | `PG.cfgTag`, `PG.evl`, `PG.select` | |
| 3D view | `PG.Twin` | Panes, camera, labels, authority layer, parts stand |
| 2D plan | `PG.Plan`, `PG.planBase` | Same panes. Also used for editor, incident and passport |
| Timeline, trace, run list | `V.timeline`, `V.experiment`, `V.runs` | Text equivalent to the scene |
| Command chain | `chain` in `views.js` | Proposed, approved, sent, acknowledged, rejected, expired |
| Graph and list | `V.impact` | Same nodes in both |
| Passport | `paper` in `views-trust.js` | Frozen record with current standing |
| Presenter bar | `V.presenter` | |
