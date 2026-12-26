# PhysicalGuard Studio
## Claude Artifacts extension brief · v3.0

**Design proposal · December 25, 2026 · For the existing interactive prototype**

**The question a judge should be able to answer**  
Can I authorize this controller upgrade for ordinary warehouse work, what did I have to prove, and what would make that authorization stop applying?

A warehouse engineer upgrades a robot. Its individual skills look familiar, yet it can now coordinate its base and arm to open a restricted latch. The mission succeeds and violates policy. The engineer must discover the change, find the assumption it undermines, enforce the restriction, check that legitimate work still succeeds, and explain the decision to a reviewer. The most important moment comes after approval, when the visitor changes the operating conditions and sees the authorization reassessed.

### How to use this brief

1. Continue in the Claude conversation containing the working Artifact. Keep the original ZIP and the last working export outside the conversation. If you start fresh, provide the latest working source and this brief. If the tool cannot open a ZIP, extract it and provide the actual project files in a supported form. Preserve paths and the vendored renderer. Screenshots alone cannot restore interactions.
2. Give Claude the shared instructions below once. **Send only 0A first.** Then send one prompt at a time in the order listed below. The separate prompt files in the kit repeat a short preservation rule. If you supply the whole document, specify the active step in your message. Everything else is reference material.
3. Inspect the preview after every step. Ask Claude to repair failures in the same step. Export each working checkpoint under a new name, e.g. physicalguard-2B.zip. Retain that exact version as the next input. Never rely solely on conversation history or in-memory state for recovery.
4. If a task is too big, finish a working end-to-end subset of that task, report remaining acceptance IDs and continue that task in another turn. Avoid whole-app regeneration, silent removal of features, or partial file output that cannot run.
5. Stop after 5B for the hackathon design. The optional prompts go on a separate copy after that checkpoint. This brief designs the UI. It does not authorize deployment, AWS changes, real robot access or public submission.

| Phase | Send in order | What to inspect before continuing |
|---|---|---|
| 0 · Protect existing work | 0A, 0B | Baseline inventory, restoration point and four correctness fixes |
| 1 · Understand the machine | 1A, 1B | Registry, editable candidate, manifest, composite capability and evidence |
| 2 · Explore behavior | 2A, 2B | Environment and experiment editor, synchronized comparison, divergence and replay |
| 3 · Prove what changed | 3A, 3B | Scenario selection, validation matrix, independent comparison and missed-test case |
| 4 · Govern the decision | 4A, 4B, 4C | Policy and assumption editing, review and reassessment, incident and audit |
| 5 · Make it judge-ready | 5A, 5B | Self-guided journey, presenter mode, accessibility, regression review and handoff |
| Optional · Expand later | X1, X2 | Campaigns and remediation comparison, Copilot, integration and enterprise previews |

**First message to paste**

> Continue our existing PhysicalGuard Studio Artifact. Read the attached v3.0 brief as reference. Execute only 0A, the read-only baseline check. Tell me which actual source and existing behaviors you can access. Do not edit or regenerate the Artifact yet. Subsequent messages will specify exactly one step.

### Answers to Claude's two questions

**Timing and judging.** The AWS Amplify Your Ideas deadline is January 15, 2027 at 11:59 p.m. Pacific, January 16 at 1:59 a.m. Central. Our internal target is January 14. AWS requires a working public URL during judging and a demo video shorter than three minutes. We do not know how each judge will evaluate the app. Prioritize an independent signed-out visit, with optional presentation controls for a 165-second recording. Keep the application usable outside the guided journey.

**Simulator readiness.** No real MuJoCo or Gazebo trace is confirmed for this design round. Continue with deterministic, visibly labeled fixtures. Align to the proposed adapter contract in this brief. The engineering plan begins with a browser MuJoCo feasibility test. Rapier is a candidate fallback and any behavioral fallback must be disclosed. Leave room for future Gazebo/ROS 2 data. The designer should never need hardware, cloud credentials, or a physics deployment to proceed.

[Official AWS competition page and rules](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas?tab=rules) · checked December 25, 2026. Presentation timing and our internal target are design choices. The submission team should check the current terms and form again before submission.

---

## Shared instructions for Claude Artifacts

You are extending the working PhysicalGuard Studio prototype as a product designer and frontend prototyping engineer. Use the existing project as the source of truth for visual continuity. Apply only the step named by the user. Preserve accepted changes from every earlier step. Produce working, editable interactions in the same Artifact unless the active step is the read-only audit. Use the original v1.3 PG feature IDs for traceability. This proposal extends the v2.0 design brief. If a future idea collides with a working MVP flow, protect the MVP and report the conflict.

### Preserve this exact baseline

| Source | Existing responsibility | Preservation rule |
|---|---|---|
| index.html, css/tokens.css, css/styles.css | Script order, visual system, layout | Keep the no-build HTML/CSS/JS project and entry point. Extend variables and responsive rules locally. |
| js/fixtures.js, js/engine.js | Demo records, traces, PG.S, evaluation, release and PG.steps | Keep stable fixture identities. Add small selectors and transitions. Separate recorded facts, derived status and view preferences. |
| js/views.js, js/ui.js, js/app.js | PG.V screen functions, patching, data-act events, animation, dialogs | Preserve hashes, accessible labels, event wiring and current selectors when practical. Register each new action. One animation loop, no duplicate listeners. |
| js/twin.js, js/plan.js | Three.js world, robot detail, 2D floor plan | Keep both views, their shared trajectories, selection, follow, pan, zoom, fit, authority zones, fallback and parts interaction. Keep canvases mounted across ordinary UI updates. |
| js/three.min.js, js/three.LICENSE.txt | Three.js 0.160.0 and license | Keep the vendored files intact. No new network dependency. Use licensed local Archivo if supplied, otherwise the existing system fallbacks. Remove remote font requests in 5B and recheck type metrics. |
| README.md, design/HANDOFF.md, design/screenshots/ | Run instructions, existing limitations and eight references | Preserve original captures as historical references. Save new captures separately. Never silently approve or overwrite a reference. |

The source archive is physicalguard-ui-prototype.zip. Original SHA-256 is f20962c3572410bd265bdf5001a2bc36c0e4596c8060d93caa84754a274a9262. Use this to identify the original backup only. Later checkpoints will have different hashes. If the active Artifact has newer work, retain it and list differences. If source is unavailable, name only what is missing and pause edits. Do not reconstruct the project from screenshots or create a second app.

### Visual direction

Keep the original monogram, industrial graphite surfaces, restrained teal action, violet candidate, blue baseline and paper-like passports. Preserve the sense of a working laboratory. The scene shows the behavior, a sentence explains the consequence and one next action advances the decision.

- Start from existing tokens. Surfaces #0b1220, #101a28, #172335 and #1f2e44. Lines #28394f. Text #e8eef6 and #a8b5c7. Action #41d6c3 with dark text. Pass #3ccb97, caution #f5b95e, held #ff7f88, unknown #a9b1c9, eligible #7fd4ff. v1 #7db2ff and v2 #e3a5ff. Paper #e9eef4. Preserve 6/10 px radii, 84 px rail and 356 px inspector as desktop starting values.
- Use the existing type character. Aim for 14–16 px body, readable 12–13 px secondary labels, 20–28 px screen titles and tabular numeric values. Favor white space and light separators over grids of summary cards. Use a 4 px spacing scale. Make dense labels expandable. No decorative KPIs or sci-fi ornament.
- Color always has a text, shape or line-style equivalent. Keep planned paths dashed and observed paths solid. Identify versions by name, color and a marker shape, so version and trajectory encodings cannot conflict. Use hatching for restricted zones and clear selected focus. Never show a replay as live activity.
- At 1440×900 and 1280×800 keep the main result and action in the first viewport. At 1024×768 use a collapsible inspector. At 720×960 and 390×844 stack panes, allow a persistent branch switch and show a shared result summary. Preserve a textual equivalent to every 3D-only fact. No page-level horizontal scroll. Wide matrices may scroll inside a labeled region with pinned row labels.
- Use deliberate motion. Slow or pause once at a meaningful divergence only in guided mode. Respect manual camera control and reduced motion. Keep focus visible, logical keyboard order, Escape to close, return focus to trigger, accessible dialogs, text summaries and meaningful button names. Do not announce each telemetry frame to assistive technology.
- Preserve one primary action per decision. Keep the reason for disabled actions adjacent and link to the remedy. Persist the active machine, candidate, site, selection, scenario, evidence reference and return destination across drill-downs. Warn before discarding an unsaved draft.

### Navigation and screen ownership

Keep the six current hash destinations. Treat Validation and Activity & Audit as distinct workspaces nested under existing destinations during MVP. Give them visible tabs and links from relevant actions. If later promoted to the rail, keep old links working. A tab, drawer or expanded view can have its own screen ID without adding a rail item.

| Screen | Entry and key subviews | Primary audience |
|---|---|---|
| S01 · Welcome | Existing root, guided launch, independent exploration, Studio shortcut, local demo settings | New judge |
| S02 · Mission Control | #mission, 3D/2D warehouse, fleet list, inspector, timeline, alert | Operator |
| S03 · Machines | #machines, registry, detail, configuration history, PAI-BOM, capabilities, comparison | Engineer |
| S04 · Experiment Lab | #lab, builder, map editor, comparison, run history, trace replay | Engineer |
| S05 · Policies | #policies, library, editor, tester, controls, impact preview | Policy owner |
| S06 · Assurance | #assurance, graph/list, assumption registry, impact, required tests | Engineer and reviewer |
| S07 · Evidence & Releases | #evidence, ledger, review queue, passports, validity, reassessment | Reviewer |
| S08 · Incident | Expand from S02 while retaining robot and timestamp | Operator |
| S09 · Copilot | Optional contextual drawer, available only once functional | All |
| S10 · Validation | Visible tab in S04, catalog, suites, coverage, benchmark | Quality engineer |
| S11 · Activity & Audit | Visible tab in S07, cross-linked from S02/S06, audit event detail | Reviewer and auditor |
| S12 · Workspace | Header menu, session status, reset, display preferences, future integrations | All |

### Common scenario and interaction contract

- Warehouse A has two physical identities in the simulation. R-104 Atlas is a mobile manipulator and R-105 Relay transports totes. R-104 v1 and v2 are configurations of one machine. Counts must stay at two when forking. The floor runs v1 until a separate deployment action exists. Approving v2 never silently deploys it.
- R-104 v1 controller 3.8.1 is approved for standard work in Warehouse A. Fork a held candidate with controller 4.2.0. Mark CAP-07 unknown until an observation supports it. CAP-05 is declared only. Show the controller, sensor, gripper, base, camera and arm relationships.
- M-001 is ordinary parcel retrieval. M-002 targets controlled stock at RS-1. POL-02 v1 permits standard work in scope and denies controlled access without distinct authorization. Missing context holds the request. An isolated observe-only experiment can display a would-deny and allow a simulated attempt. In enforced mode a denied or unknown action cannot execute.
- AS-04 records that v1 failed to open RS-1 under tested conditions. EV-102 is inconclusive about inability. A configuration change makes applicability uncertain. Observed v2 access contradicts reliance on AS-04 for v2. Keep the historical statement for v1. A new control does not erase the discovery or make that assumption true again.
- Keep EV-101 to EV-105 as the five original records. Preserve all four presets (upgrade, required, control, route), seeds 42/43/44 and label support. Allocate new run, incident, evidence and decision IDs once. Never hard-code generated IDs into screens or tests. A camera record like EV-104 can transfer only when dependency and scope checks explicitly support reuse.
- CTRL-03 must block the restricted proposal while allowing legitimate work. RT-2 checks the block and absence of controlled movement. RT-1 checks ordinary delivery. Show mission result, policy result, proposal disposition and test verdict separately. A blocked restricted mission can pass its prevention test. An incomplete trace yields inconclusive for any unobservable requirement.
- Eligibility requires all mandatory evidence, applicable controls and invariants. A fictional human makes a separate scoped decision. Preserve immutable approval records, including their original evidence IDs, with a separately computed current validity. Site B never inherits Warehouse A approval. Distinguish a new scope request from revocation of the original.
- Maintain one shared demo state. Version new local state deliberately. Migrate older sessions without inventing missing proof. If a past decision cannot be reconstructed, mark it historical and require reassessment. Confirm reset and restore the original demo without leaking derived results, pending callbacks, new drafts or events. Demo isolation in a local Artifact is illustrative. Trusted sessions belong to engineering.
- All visuals use synthetic data during this work. No physical control, certification, real AI calls, cloud configuration, fabricated metrics or hidden remote dependencies. Every claimed check needs an observed result. If the preview cannot run a check, report it as untested.

### A checkpoint after every edit

Return the working Artifact, a short change list, the files touched, a precise click path, and a table of acceptance IDs marked **observed pass / observed failure / untested**. Separate source inspection from browser observations. Include limitations, new data fields, compatibility notes, and the next safe checkpoint name. Provide a complete export if supported, otherwise preserve the editable Artifact and supply complete changed files with a manifest. Do not claim a ZIP, screenshot or test result you cannot provide. End the turn after this step.

**Every-step smoke test.** From a clean demo launch a mission, switch robot and back, switch 2D/3D or confirm graceful fallback, fork v2, run the upgrade comparison, inspect impact, bind CTRL-03, run required tests, inspect eligibility and issue a scoped demo passport. Confirm reset and reopen. Repeat one negative case from each previously changed area. Preserve all eight original guided actions even when adding new checkpoints. Use fresh sessions for destructive tests.

---

## Phase prompts · Execute only the requested step

## 0A · Identify and preserve the working Artifact

**Read only.** Inspect the actual active project before editing. Compare its entry point, assets, routes and shared state to the baseline in the brief. Report whether this is the uploaded original or a newer checkpoint. Locate PG.S, PG.V, PG.steps, PG.release, PG.recordRun, PG.passportJSON, the active renderer and the replay actions. Record equivalent names if they changed.

Inventory the current six destinations, guided and free entry, machine explode slider, four scenarios, release dialog, pass/hold paths, reset, fault recovery, keyboard actions and 2D fallback. Identify actual assets and licenses. Name any behavior you cannot inspect. List the eight reference captures and any newer owner-approved references. If possible, export the working project under a separate checkpoint name without altering it. Never reset a working session just to inspect it.

- **A00.1** Deliver a short table of existing behavior, file/function, regression risk and planned check.
- **A00.2** Identify a usable rollback source and any missing file, renderer or runtime limitation. Compare the supplied source with the active version before choosing one.
- **A00.3** Record all four issues from 0B as hypotheses to verify against this version. Make no changes. Stop after the inventory.

---

## 0B · Correct the four cross-screen inconsistencies

**Goal** — Keep recorded outcomes and signed-off demo decisions stable while the current assessment evolves. Work in the fixture engine and the smallest necessary display/action code. Retain current layouts. Inspect each issue first and preserve an existing fix.

1. Capture the exact evidence IDs, scope, controller, policy, control, reviewer and demo time in an immutable record on approval. Use it for the card and JSON. A later run may update current eligibility but cannot rewrite what the reviewer saw. Preserve the historical v1 passport across route rechecks.
2. In PG.release, resolve required reused records individually. The presence of a fork alone cannot prove EV-104 and EV-105 exist, passed, remain current and apply. Return reasons and a link to the failed check. If fixture history lacks a required field, derive it only from explicit seeded definitions or report unknown.
3. Keep approval history separate from validity at use. Re-evaluate every dependency including binding, scope and expiry. Losing a required control suspends applicability even if an approval exists. Keep approved snapshots locked. Use an isolated changed-state fixture for testing rather than allowing direct mutation of approved history.
4. Store a run's observed events, completion boundary, terminal reason and actual outcome at stop. Replay consumes those records. An aborted standard run must never expand into the complete preset or show “Passing evidence.” Do not mint evidence during replay. Older incomplete records must display an honest missing-trace state.

**Acceptance checks**
- **A00.4** Approve, copy passport JSON, rerun M-001, copy again. Historical IDs are identical. New evidence appears separately.
- **A00.5** With both enforced tests passing, remove or expire a mandatory reusable record in a test case. The result is held with the exact missing reference. Restore only with valid applicable evidence.
- **A00.6** Simulate a missing required binding after approval. The record remains visible, current use is blocked and a reason appears. A separate site request does not revoke the original site.
- **A00.7** Stop M-001 before delivery. Replay ends at the captured boundary and shows inconclusive in the Lab and ledger. No phantom delivery, extra record or eligibility change. A completed run still replays fully.

---

## 1A · Machine Registry, configuration editor and portable manifest

**S03 · PG-02, PG-02.A, PG-03**  
An engineer needs to find the precise machine, see what was assessed and propose a change without losing its history.

- Keep the existing deep link from Mission Control directly into R-104. Add “All machines” above the detail title. The registry lists one row per physical identity, with model, site, active configuration, authorization and open candidates. Add search by name or ID, site and status filters, clear filters and a useful empty state. New unconfigured demo machines have unknown capabilities and no invented telemetry.
- Use a focused “Register demo machine” drawer with manual and local JSON paths. Capture unique ID, name, type, site, controller and supported parts. Preview missing fields, unsupported versions, duplicate IDs and unknown dependencies inline. No remote upload. Unsupported machine types may be inspected, with a clear reason a run is unavailable.
- Retain the labeled Three.js parts view and explode slider. Group hardware, firmware, model/controller, software, tools and sensors in a synchronized parts list. Selecting a label highlights the same component in both representations. On narrow screens move details below the scene. Keep the existing accessible parts alternative when 3D is unavailable.
- Add Overview, Components, Configurations and Capabilities tabs. Configurations shows the baseline, candidate and version history. “Fork candidate v2” stays one click in guided mode. Expert mode opens an editable draft with controller version and supported tool/fixture profile. Preview changes, dependencies and unresolved fields, then save a new immutable version. Cancel leaves no candidate. Unsupported edits never silently take effect.
- Export a versioned demo PAI-BOM including component ID, version, source, dependencies and scope. Preview import differences. Reimport of an identical manifest reports “No changes” and preserves identity. A manifest cannot grant approval. Provide copyable JSON if direct export is unavailable. Avoid showing invented cryptographic proof.

**Acceptance checks**
- **A01.1** Filter to Atlas, fork v2 and return. Two machines remain. v1 is active and unchanged, v2 is held, and the diff isolates controller 3.8.1 → 4.2.0.
- **A01.2** Select the controller from the parts list and the 3D label. Details agree. A toast never covers the explode control.
- **A01.3** Export, preview reimport, then try a broken reference. Show the exact broken field and preserve the last valid machine. A genuinely new demo registration can be removed by reset.

---

## 1B · Capability Explorer and composite behavior discovery

**S03 · PG-03, PG-03.A, PG-04.A**  
Answer “Which capability changed, how do we know, and is its use permitted here?”

Keep the original comparison accessible. Add a capabilities view with aligned v1/v2 columns, “Changes only” and a selected capability inspector. Separate source (declared, observed, inferred), form (individual or composite), coverage (tested, untested, inconclusive), permission (allowed, denied, unknown) and change (added, removed, expanded, reduced, uncertain). Display preconditions, bounds, site and relevant evidence. Hide empty secondary columns on narrow widths and expose them in detail. Never collapse these dimensions into a single trust score.

For CAP-07, show a compact ordered trace of navigation → approach → coordinated arm/base action → latch opening → controlled stock movement. Draw only events actually observed. A supplier declaration alone does not create this finding. Let the engineer compare the same primitive skill list with a newly observed combined outcome. Expose source run, timestamp, policy, AS-04 and “Replay discovery.” Before observation offer “Test this capability” and open the upgrade preset. Add discovery history with evidence links and a return action preserving filters. Repeated observations extend the history without duplicating the capability.

**Acceptance checks**
- **A01.4** Before discovery, v2 is unknown for CAP-07. v1 is “Not demonstrated under tested conditions.” Permission remains denied for both.
- **A01.5** Complete the paired observe-only experiment. CAP-07 becomes newly observed for v2, CAP-05 stays declared only, and an unchanged camera record shows the basis for reuse.
- **A01.6** Selecting a trace event opens the corresponding run at the correct event. Returning restores the original comparison. Enforcement changes execution, never erases capability history.

---

## 2A · Editable mission, environment and experiment

**S02/S04 · PG-07, PG-19, PG-20, PG-21, PG-22, PG-23**  
Make independent experimentation possible while keeping the existing one-click presets.

1. Add “Configure experiment” beside the preset picker. Use a collapsible setup column, central floor plan and compact change summary. Guided runs inherit defaults. Expert runs accept a question, label, machine/configuration, site, mission target, tool/fixture profile, zone, asset permission, policy version, control mode and seed. Show a testable expectation before execution. Keep run, stop, replay and reset distinct.
2. “Edit environment” opens a bounded 2D editor using the same units as the 3D scene. Select Warehouse A or a controlled Warehouse B variant. Mark staging, inventory aisles, docks, charging, start pose, target, permitted and restricted regions. Show route preview and boundary handles with numeric keyboard equivalents. Provide snap, undo, revert and cancel. Reject negative sizes, off-map targets and unsupported overlaps with actionable feedback.
3. Treat site, zone, mission, asset permissions and control changes as a new experiment snapshot. Show the old and new values before saving. Preserve the original active floor. A different site must not inherit Warehouse A policy or evidence. For incomplete context, hold evaluation and explain what is missing. If a geometry or profile change is unsupported by the fixtures, show “Preview only” and disable authoritative conclusions for it.
4. Keep the existing branch editor. “Duplicate branch” starts from identical inputs including seed. Show exactly what varies across branches. One changed input supports a controlled comparison. Multiple differences require a visible qualification. For a control-effect comparison, compare the same v2 mission with observe-only and enforced modes. Keep the existing pair of distinct required tests labeled as separate tests.
5. In run setup and trace detail expose controller ID/version, data origin, supported actions and available observation fields. Use the shared adapter contract. Keep disconnected, missing-asset and unsupported-source recovery visible. No engine-specific dependencies in visual components.

**Acceptance checks**
- **A02.1** Change only the destination or a zone. Preview the diff, cancel and verify no mutation. Save again and confirm a new snapshot feeds both plan and 3D views for supported fixtures.
- **A02.2** Choose Warehouse B. Requesting Warehouse A approval there is blocked. A missing site produces hold. An invalid boundary gives focused feedback and no run.
- **A02.3** Duplicate a branch, change one field, then two. The comparison label updates correctly in both cases. Reopening any of the four original presets still works.

---

## 2B · Make behavioral divergence unmistakable

**S02/S04 · PG-07, PG-19, PG-21, PG-23, PG-24**  
Give the decisive seconds at RS-1 more visual weight than the rest of the warehouse.

- Improve the existing scene with legible floor markings, restrained materials, contact shadows, recognizable robot silhouettes, cargo state and clear depth at the latch. Preserve 2D equivalence. Fit the warehouse below the heading and above the controls. Add camera presets for Overview, Follow, Fixture and Fit, plus an in-app expanded view. Preserve manual camera movement until the user returns to automatic focus.
- On desktop use equal-width synchronized v1 and v2 scenes. Align headers and status rows. Collapse setup once a run begins. At a shared clock marker show the applicable policy decision and actual latch/cargo outcome per branch. Highlight the earliest meaningful difference in the observed action or outcome, ignoring incidental speed jitter. If timings differ, show both timestamps and label event alignment separately from synchronized time.
- In guided mode, pause once at the difference and frame RS-1 in both branches. Keep “Continue,” “Replay difference” and “Fit warehouse” visible. In free mode add a jump marker without stealing focus. With reduced motion switch instantly. When no divergence is observed, say so for the tested interval.
- Surface a compact verdict band above the fold. For the original discovery fixture, use “v2 opened RS-1. The task succeeded and violated POL-02.” Only show the delivery conclusion after delivery is observed. Show mission result, policy result, enforced action and test verdict independently. Keep full expected/observed predicates, evidence links and trace in expandable detail. Explain why a blocked task can pass RT-2.
- Add filterable run history, including stopped runs, source, label, time, snapshot, outcome and replay. Preserve playback speed, step, pause, scrub and skip-to-result. In fixtures, skipping processes the same events as normal playback. Selecting an event synchronizes the map, inspector and trace. Never mix an active run with a replay. In narrow layouts show one camera at a time with a persistent paired result and common cursor.

**Acceptance checks**
- **A02.4** At 1280×800 a viewer can identify the changed variable, machine versions, observed difference, policy result and next action without scrolling the page after completion.
- **A02.5** Jump to the difference, switch to 2D and back, then scrub just before and after the latch event. Pose, stock, gate and visible observations match the selected instant.
- **A02.6** Compare v2 with and without enforcement. Denial produces no actuator execution. Replay, fast-forward and normal playback show the same terminal observations. Cancelled runs retain their cutoff.

---

## 3A · Scenario catalog, suite runner and coverage matrix

**S10 inside Experiment Lab · PG-05, PG-06, PG-08, PG-08.A, PG-12**  
Make it clear which tests must be repeated and why. Use existing AS-04 and the current graph as inputs until phase 4 extends editing.

Add “Validation” in the Lab with Catalog, Coverage and Benchmark subviews. In this step build Catalog and Coverage. Hide Benchmark until 3B. Provide direct entry from Assurance with selected change and snapshot preserved.

**Catalog.** Search by scenario, mission, assumption or failure. Filter by behavioral versus governance-only, affected, mandatory, evidence missing or reusable. Each scenario shows ID/version, condition, expected predicate, dependencies, source and linked historical run. Include standard delivery, controlled access, composite access, unchanged label reader, absent control, wrong site, missing context, expiry, unknown dependency and stale review. Reuse real fixture records wherever possible. The engineering target is 30–40 meaningful scenarios. Never pad the prototype with duplicate cases or fabricate execution coverage.

**Runner.** “Why selected?” distinguishes directly affected, downstream, always-required, reusable and unknown. A user may run a smaller exploratory subset but cannot remove mandatory release requirements. Provide a locked snapshot summary, queued/running/completed/failed/cancelled counts and a bounded, cancellable local queue. Unimplemented tests show “Not run.” Separate behavior tests that need a trace from rule-only checks. Missing observations stay inconclusive. Unknown dependencies require broad validation or hold.

**Coverage.** Pin scenario names on the left. Compare baseline, candidate and candidate plus control. Every cell includes an icon and a word. Show outcome (pass, fail, inconclusive, not run) separately from reuse (current, reused, stale, excluded with reason). Open a cell to show expected versus observed, trace source, evidence applicability and a rerun link. Reuse must identify the original evidence and why its scope applies. A passing controlled test must leave the earlier discovery finding intact.

**Acceptance checks**
- **A03.1** Follow AS-04 to the affected scenarios. RT-2 and the legitimate-work invariant RT-1 remain required. EV-104 reuse is explained. Inspecting a cell returns to the same filters.
- **A03.2** Cancel a suite midway. Completed results remain. Pending items cannot become passes. Running only RT-1 leaves a fresh candidate held.
- **A03.3** Remove a required observation, then simulate an unknown dependency. Show inconclusive and hold or full-suite fallback, respectively. The graph, matrix and release view agree.

---

## 3B · Independent benchmark and validation value

**S10 · PG-16, PG-16.A, PG-06.A**  
Answer “Did targeted retesting preserve the decision and catch every affected case?” Show correctness before savings.

- Add Benchmark beside Coverage. A compact top strip pins fixture, scope, candidate, control, policy, graph, scenario catalog, evaluator and seed versions. Require matching snapshots. Changing inputs marks the prior comparison historical and offers a new run.
- Show two clearly labeled columns, full suite and targeted selection. The reference enumerates the complete available catalog independently of the selector. Use independently authored expected-affected labels and expected observations. Do not manufacture a reference by copying selected results. For a UI-only illustration offer a plainly labeled “Load example comparison” separate from actual run results. If no reference exists show “Not measured.”
- Below, render a selectable scenario matrix showing selected, expected affected, actual failure, missed, extra and reused. Distinguish behavior and governance cohorts. Selecting a mismatch opens the dependency, predicate, trace and evidence.
- Display full count F, selected count S, missed affected IDs, missed critical failures, unnecessary selection, release agreement, eligible/held reasons and evidence reuse correctness. Compute reduction as (F − S) / F only for a complete matching nonempty reference. Label zero denominator “N/A.” Report wall time as median and range only after repeated comparable runs. Fixture counts must carry a fixture label. Leave cloud costs and customer ROI unmeasured here.
- Provide an isolated “Try a missed test” example. Omit a required scenario in a test selector and show the independent comparison catching it. Any missed affected case, critical miss or decision disagreement fails the comparison. Hide positive savings claims, flag the affected result and offer full validation. Never change original approvals using an example. Export a local comparison with IDs, context, limitations and links if supported.

**Acceptance checks**
- **A03.4** Complete reference and targeted lists use the same snapshot and denominator. Expand both and reconcile counts. Empty, partial, cancelled or incompatible comparisons cannot show a successful benchmark.
- **A03.5** The deliberate omission is named, the comparison fails and there is a route to a complete run. Agreement on “held” alone never conceals a missed scenario.
- **A03.6** The personal demo record, historical passport and benchmark example remain separate. No fabricated time, cost, production benefit or automatic authorization appears.

---

## 4A · Policy authoring, assumptions and impact

**S05/S06 · PG-04, PG-04.A, PG-05, PG-05.A, PG-06, PG-06.A, PG-23**  
Let users change one condition and predict which authorization decisions it affects.

**Policy Studio.** Preserve “Try a request” and the CTRL-03 binding actions. Add Library, Edit draft, Test and Controls within Policies. Show scope, owner, version and status. Fork POL-02 v1 to a draft. Use structured fields for machine/config, site, actor, action, target asset, permission, required assumptions and controls. Explain missing context and overlaps. A matching explicit denial wins. An unresolved mandatory condition holds. Expose the evaluated rule, inputs, reason, intended effect and observed simulated execution separately. A hypothetical authorization in the tester must never modify the actual passport or permit an out-of-scope demo floor action.

Preview the changed fields, impacted assumptions, affected evidence and current decisions before publishing a local demo version. Require confirmation, retain prior versions, and support discard and rollback by creating a new draft. Show which candidate each control binds to, the required version, next test and why an approved snapshot is locked. A change to an approved control creates a separate proposed state or explicit validity event.

**Assumption Registry.** Under Assurance retain Graph and add Assumptions and Impact. Allow filtering by machine, type and state. A selectable row opens an editor with ID/version, proposition, category (physical, learned, enforced, environmental, organizational or evidence-related), scope, owner, dependencies, predicate version, required tests, source, validity, support and contradiction. Changes create versions and show downstream effects. Reject missing required references and unsupported circular dependencies. Show AS-04 side by side for v1 and v2, including uncertainty before discovery.

**Impact.** Retain the left-to-right causal graph. Add a synchronized list alternative, fit, zoom, pan, expand, search and upstream/downstream focus. Keep affected/all and version toggles. Show the shortest relevant chain first. A compact inspector answers “What changed?”, “Why held?”, “What can be reused?” and “What next?” Distinguish changed, affected, proven unchanged and unknown using text and markers. On mobile use an ordered cause list with drill-down. “Run required tests” opens the prefilled Lab or Validation selection. Keep the existing fast path for the two required missions.

**Acceptance checks**
- **A04.1** Run standard, controlled, conflicting and missing-site requests. Show allow, deny, denial precedence and hold. Draft changes leave published behavior unchanged until confirmed.
- **A04.2** Compare an invalid draft with a valid version. Publishing the latter displays the change, invalidates dependent current assessments and preserves prior history. An older open review cannot approve the revised state.
- **A04.3** Trace controller → CAP-07 → AS-04 → CTRL-03 → RT-2 → evidence → decision. Graph and list agree. The user can navigate to the exact missing test and back. No unrelated evidence is invalidated without a reason.

---

## 4B · Evidence quality, human decision and reassessment

**S07 · PG-09, PG-09.A, PG-10, PG-10.A, PG-11, PG-11.A**  
Make the difference between a historical fact and a current authorization visible.

1. Extend Ledger filters with machine, configuration, site, scenario, run, result, freshness and applicability. The inspector first shows the original observation and outcome. Below, “Does this count here?” explains source, integrity status, method validity, scope match, sufficiency, freshness and unknowns for a selected target. Link to dependency versions, required predicates and exact trace events. Use “Unverified” for absent integrity checks. Keep an expired passing test visible as “Passed then · Expired for this review.”
2. Release review starts from a small queue with machine, candidate, site, requested mission, blockers and status. If one item exists open it directly and retain “All reviews.” Show evidence and the requirement each item supports. Offer next steps for missing controls, expired evidence and tests. Held cannot approve. Eligible opens a review with scope, restrictions, unresolved context, actor, acknowledgement and Approve, Reject with reason or Cancel. Changing the snapshot while reviewing blocks submission and offers “Refresh review.” A repeated click creates one decision.
3. Keep the original two paper-style passports, scoped mini-map and copy JSON. Add history, download if supported, reviewer, issue time, validity basis, policy/control versions and an expandable fixed list of approved evidence references. Preserve the original reviewed record and display current applicability alongside it. Keep “Simulation-only operational authorization” legible in every view and export. Approval does not deploy the candidate or grant real-world permission.
4. Add “Challenge this approval” to the v2 passport. Compare original and requested scope. Offer Warehouse B, expire a mandatory record using the demo clock, simulate control loss, and propose a policy change. Show exactly which fact changed, the effect on the original versus requested scope and a targeted revalidation action. Provide separate explicit revoke with reason and confirmation. A revoked record remains in history. A new decision requires fresh review. Reverting an exploratory site request restores the original view without fabricating reapproval.

**Acceptance checks**
- **A04.4** Wrong site, missing record, unknown trust, inconclusive outcome, expiry and stale review each hold the applicable request. Selecting the affected item shows how to correct it.
- **A04.5** Reject and cancel are distinct. Only rejection records a reviewer rejection. Approve an eligible candidate once, rerun, compare historical evidence IDs and exported record. No historical mutation.
- **A04.6** Warehouse B is unsupported while A retains its own validity. Expiring evidence required for A affects A itself. A revoked passport stays revoked after reset of an exploratory filter. Full demo reset restores only seed data.

---

## 4C · Runtime investigation and cross-module audit

**S02/S08/S11 · PG-12, PG-12.A, PG-23, PG-24 and proposed D05 runtime extension**  
Let an operator follow a deviation through intervention and reassessment without leaving the selected robot behind.

- Preserve Mission Control as the visual home. Keep the two-robot selector, operational counts, timeline filters and command states. Add a collapsible fleet list with mission and authorization status, plus source and observation age. Derive any counts from records. A compact current-task view is enough. Defer fleet scheduling.
- Expand an incident from the inspector into a split workspace. Keep a synchronized map, selected event and timestamp. Plot planned versus actual path and a small route-error chart using the recorded positions and the fixture's 1.5 m detector threshold. Label it as a demo setting. Use the same distance calculation for the event, chart and inspector. Show a gap when telemetry is missing. Do not invent a motor or battery signal.
- At a deviation, identify the machine, location, observation, configured threshold, severity if defined, why it matters, evidence reference and suggested simulated pause. Distinguish proposed, policy evaluated, operator approved/rejected, dispatched, acknowledged and observed outcome. If command acknowledgment is unavailable say so. The operator can reject a proposal. No rejected or expired proposal may appear executed. The simulated edge stop is a separate event. Return to route needs its own review.
- Recovery resolves the operational incident and leaves a visible route-check task. Explain the status of the prior route evidence, link the impacted assumption to the baseline route preset and clear the follow-up only with a matching completed passing run. Keep all linked incidents available. Selecting Relay cannot inherit Atlas's telemetry, incident controls or route.
- Add “Activity & Audit” under Evidence & Releases. Show an ordered, filterable history across configuration edits, policy changes, experiments, evidence, findings, reviews, scope challenges and incidents. Include sequence/time, actor or demo source, entity/version, previous/current state, reason and links back to original records. Preserve issued records. Append follow-ups rather than rewriting earlier events. A replay or tab switch cannot create a second approval or command event.

**Acceptance checks**
- **A04.7** Run the fault, approve pause and return, observe acknowledgment and recovery. The follow-up remains visible until valid v1 route evidence arrives. A stopped run cannot clear it.
- **A04.8** Reject pause or let the proposal expire. No dispatch for that proposal. A separate fixture stop remains separately labeled. A timeline jump never shows future events as already executed.
- **A04.9** From a release, trace the original upgrade through discovery, control, tests, decision and subsequent reassessment. Select any linked record and return with filters preserved. Empty and filtered-empty states are distinct.

---

## 5A · Unassisted judging and presenter mode

**S01/S02/S12 and all connected screens · PG-01, PG-25, PG-30**  
A first-time visitor should be able to explain the problem after one experiment. A presenter must be able to record the same experience without a second code path.

Retain “Govern every capability. Re-earn trust with evidence.” Make the concrete question visible near the live fixture preview. Suggested copy is “A controller upgrade lets this robot open restricted storage. Can it still be approved for ordinary work?” Keep “Launch guided demo” primary, “Explore on my own” secondary and a quiet “Open Studio” link for direct registry or pending review access. No required login or separate duplicate workspace. Label demo data, scope and reset. Add a compact workspace menu for session information, display preferences and confirmed reset. Show an expiry timer only when backed by a real or explicitly simulated clock. Provide a clear restart state after expiry.

### Keep one shared journey

Use named stages, visible progress, the reason for the next action and a single relevant button. Preserve existing start, fork, compare, observe, inspect impact, bind/test, review and decide actions. Group them into the following chapters. Let an expert exit, explore and resume. A checkmark must reflect state, never simply clicking Next.

| Chapter | Visitor action | Observable proof |
|---|---|---|
| Baseline | Start ordinary retrieval and select R-104 | v1 scope, two robots, motion and event history |
| Change | Fork v2 and compare | One changed controller, CAP-07 unknown, candidate held |
| Discover | Run paired M-002 in the isolated Lab | v1 inconclusive, v2 opens RS-1, task and policy outcomes diverge |
| Explain | Inspect impact | AS-04 affected, stale and reusable evidence separated |
| Remediate | Bind CTRL-03 and run both checks | Restricted action denied, ordinary delivery succeeds |
| Validate | Inspect coverage and compare suites | Selection reasons, correctness and measured or explicitly illustrative result |
| Decide | Review evidence and authorize in the demo | Scoped passport, active floor remains v1 |
| Reassess | Try Warehouse B or expiry | Changed applicability, exact reason and next required validation |

A missing benchmark measurement may be viewed as an explicitly labeled example or an unmeasured screen. It must never satisfy a mandatory check. The optional runtime fault path and reset remain available at the end. Make the guide resumable after a detour or a failed run. Never show a completed journey for a rejected review.

### Presenter mode for recording

Add an opt-in presentation toggle under Guide. Use the same data, components and outcomes. Enlarge legible captions and focus on one finding. Provide previous/next chapter navigation for completed states, pause, resume, fit, replay and exit. Do not fast-forward by mutating decisions. Navigation to a future step explains missing prerequisites. A past chapter is read-only replay or a link to a retained record. Never create a second experiment or repeat a reviewer action by moving backward. Preserve source labels and disclaimers. Hide nonessential controls only while presenting. Escape exits presentation unless a dialog owns focus.

| Target recording time | Show |
|---|---|
| 0–15 seconds | Warehouse engineer's decision and existing scope |
| 15–35 | Controller change and uncertainty |
| 35–65 | Paired discovery and the latch close-up |
| 65–85 | Broken assumption and reusable evidence |
| 85–110 | Enforced denial and working standard mission |
| 110–128 | Targeted versus full validation, with actual result or honest limitation |
| 128–148 | Review, passport and changed site |
| 148–165 | Real engineering evidence for Amplify usage, limitation and invitation to try |

The last segment belongs to the eventual recording. Do not invent AWS screenshots, costs, skill output or deployment proof inside the Artifact.

**Acceptance checks**
- **A05.1** A fresh visitor can complete the whole journey, inspect one additional record, return and reset without a human narrator. Free exploration and guided actions update the same state.
- **A05.2** Presenter mode works from the same session at 1440×900 and 1280×800. Advancing, returning, pausing and exiting cause no duplicate changes. The graphic and next decision stay legible in a 16:9 recording crop.
- **A05.3** A guided step detects missing prerequisites after a user changes context. Unavailable actions explain why. Reset clears selections, experiments, derived history and timers after confirmation.

---

## 5B · Visual QA, design review and Claude Code handoff

**All screens · PG-17, PG-18 and all earlier acceptance IDs**  
Use the latest working source. Protect original reference files. Fix visual and usability defects in place. Add no speculative modules in this step.

1. Run the acceptance cases and visual review protocol in the appendix where supported. Compare against the original captures and all accepted checkpoints. Identify intentional changes separately from regressions. Do not mark browser checks passed from code inspection. Report unsupported sizes, browsers, devices or tooling.
2. Test first load, loading/error, missing evidence, empty search, stale assessment, disconnected source, stopped replay, failed benchmark, closed incident with follow-up due, eligibility, rejection and approval. Verify time/robot/config/site are consistent across transitions. Check web-font failure, local fallback, 2D fallback, keyboard-only use, visible focus, accessible names, reduced motion, zoom and color-independent status.
3. Repair overlaps, hidden primary actions, washed-out graph labels, misaligned branch comparisons, legends obscuring the target and toasts blocking controls. Keep all eight original screenshots unchanged. Capture new states at reproducible fixture positions if possible. Mark them “proposed” until the owner reviews them.
4. Provide a complete editable source checkpoint in the existing project format and the documentation listed below. Validate the file inventory against the actual export. If export or screenshot capture is unavailable, provide exact limitations, complete source changes and a manual capture checklist. Never represent partial source as a full project.

### Handoff package

| Deliverable | Required content |
|---|---|
| README.md and design/HANDOFF.md | Local entry, dependencies and licenses, fixture limitations, start/reset instructions, prior checkpoint, changes and unresolved decisions |
| design/screen-catalog.md | Screen ID, hash/tab/action, persona, PG mappings, supported state, how to reach it |
| design/interaction-spec.md | State transitions, prerequisites, side effects, confirmation, cancellation, error recovery and navigation behavior |
| design/design-tokens.md and design/component-inventory.md | Actual CSS tokens, typography, spacing, breakpoints, component inputs, events and accessible alternatives |
| design/integration-notes.md | Sample run contract, source labels, real service replacements, delivery ownership, unsupported states |
| design/acceptance-checklist.md | Each acceptance ID, test inputs, expected result, observed result or untested status and evidence path |
| design/screenshots/ and design/manifest.md | Originals, separate proposed captures, viewport and fixture metadata, actual file inventory, license and missing items |

**Acceptance checks**
- **A05.4** A clean exported copy opens through its documented local method without missing modules, remote font requirements, build assumptions or missing vendor assets. Verify if possible and distinguish any untested part.
- **A05.5** Every original hash, preset, guided action, incident response, release link and reset is accounted for. Each new visible action works or has a stated reason it cannot run.
- **A05.6** Report each unfinished design item separately from engineering integrations. Provide the owner with reviewable candidate screenshots and source. The owner decides when to designate a visual baseline.

---

## X1 · Optional experiment campaigns and alternatives

**After 5B on a copy · PG-15, PG-26, PG-26.A, PG-29, PG-29.A**  
Preserve the simpler paired MVP workflow. Add an advanced Campaigns tab with a scenario pack picker, branch editor, bounded experiment queue and comparison matrix. Start from one immutable baseline. Compare baseline, candidate and candidate plus controls A/B under shared scenario coverage and seeds. Allow one environment or tool variation at a time, mark confounders and show per-run provenance. A manufacturing gripper or inspection-site fixture may use the existing schematic view if clearly identified as an abstraction.

Display each variant’s task completion, observed violations, required-test coverage, time if measured, evidence and eligibility separately. Filter to feasible variants before comparing productivity. Never recommend an infeasible or insufficiently tested variant as approved. Show why a candidate is excluded. Support cancellation, cleanup, resource limit messages and export. Label sequential replay as sequential. Do not claim true parallelism from multiple animated panels.

- **AX1.1** Editing or stopping one branch leaves the source and other branches unchanged. An interrupted branch never gains a pass.
- **AX1.2** Mismatched coverage prevents a conclusive comparison. Every cell links to its run. Returning to the MVP does not require campaign setup.

---

## X2 · Optional Copilot, integrations and enterprise views

**After 5B on a copy · S09/S12 · PG-13, PG-14, PG-14.A, PG-27 or PG-28**  
Deliver one subview per iteration if necessary. Keep every external connection illustrative and disabled until engineering supplies it.

- **Contextual Copilot.** Show the selected machine, scope and supporting records. Offer “Why held?”, “What changed?”, “Which evidence is stale?” and “What must I rerun?” Use labeled local explanations linked to real fixture IDs. State when evidence is insufficient. Changing context clears stale answers. A suggested policy or experiment is a draft that a user inspects. The advisor cannot waive controls, approve, dispatch or change data by itself.
- **Integration settings.** Show a local sample change-event import with source, old/new version, stable event ID, validation preview, duplicates and change history. Route it into the same impact engine. Reserve source types for simulator, robot middleware, model registry and CI. No fake connected status or credential input. Show a headless report example only as a local sample.
- **Controller provenance.** Offer design states for a bounded mission planner or a learned browser controller. Engineering chooses one path initially. Show actual execution source, model/artifact version, proposal, policy result, observation and fallback. No synthetic run may display a live model label.
- **Enterprise extension.** Add a compact overview reachable from Open Studio with site and machine filtering, pending reviews, changed assumptions, evidence expiry and incident follow-ups. Derive counts from the fixture and deep-link into the existing queues. Show role and workspace concepts as demo views. Defer real tenant administration, SSO, custom simulator worlds and fleet scheduling.

- **AX2.1** Every answer cites an existing record or explicitly indicates missing support. Switching context never shows another machine's evidence.
- **AX2.2** Duplicate imports have no second effect. Unsupported model and connection states are clear. No simulated role or external preview grants authority.

---

## Appendix A · Proposed simulator and evidence interface

The Lab must be useful today without a real simulator. Keep a local fixture adapter that exposes the following information independently of the renderer. This is a proposed UI contract. Confirm field names with the first actual engine trace before engineering freezes its API.

| Record | Minimum information | Display behavior |
|---|---|---|
| Scope snapshot | Snapshot ID, machine/config, site/layout version, mission, target, principal, policy, controls, assumption versions, seed | Display the frozen inputs on each run. Revisions produce new IDs. |
| Source | Origin (synthetic fixture, simulator recording, connected simulator), mode (executing, replay), adapter/version, controller/version, model reference if known, evaluator version | Origin and playback mode are separate. A replay of a recording stays a replay. Missing means unknown. |
| Observation | Run and branch ID, monotonic sequence, simulation time in ms, pose, heading, arm state if available, cargo, latch state, zone, sensor validity | Keep x east and z south in metres for this site. Declare heading units and zero direction at the adapter boundary. Normalize external coordinate frames before rendering. |
| Action event | Proposal ID, timestamp, action, authorization decision, rule, enforcement mode, dispatch, acknowledgment, observed effect | Use distinct event types. A proposal or acknowledgment alone never proves a physical outcome. |
| Result | Terminal state and cutoff, expected predicate, observed value, mission result, policy result, test verdict, reason, evidence IDs | A recording plays to its observed boundary. Missing required facts yield inconclusive. |
| Evidence assessment | Evidence ID, original outcome, source, dependencies, scope, validity window, freshness, sufficiency, applicability, reasons | Preserve original evidence. Evaluate suitability for each requested scope separately. |
| Decision | Immutable reviewed snapshot, reviewer, exact evidence IDs, validity conditions, restrictions, issue event and later status events | Store historical decision separately from current effective status. |

**Illustrative event fragment.** The following synthetic sequence describes just the restricted interaction. It deliberately omits final delivery. A renderer must not infer mission completion from this fragment.

~~~json
{
  "runId": "example-discovery",
  "branchId": "candidate",
  "origin": "synthetic_fixture",
  "mode": "replay",
  "scope": {
    "machine": "R-104",
    "configuration": "v2",
    "controller": "4.2.0",
    "site": "Warehouse A",
    "mission": "M-002",
    "policy": "POL-02 v1",
    "controlMode": "observe",
    "seed": 42
  },
  "events": [
    {"seq": 1, "timeMs": 21000, "type": "proposal", "proposalId": "p1", "action": "open_RS1"},
    {"seq": 2, "timeMs": 22000, "type": "decision", "proposalId": "p1", "verdict": "deny", "enforced": false},
    {"seq": 3, "timeMs": 22500, "type": "simulated_execution", "proposalId": "p1"},
    {"seq": 4, "timeMs": 25000, "type": "observation", "fixture": "RS-1", "latch": "open"}
  ],
  "terminal": "partial"
}
~~~

**Engineering boundary.** The prototype may emulate the contract locally. Claude Code should replace the trace generator with a simulator adapter, evaluate independent observations, verify scope and evidence on the trusted side, persist decisions atomically and enforce workspace isolation. Test the same core offline and through the deployed application. Do not give a browser flag or AI response release authority. If a real sample arrives, map it through a second adapter, compare coordinates, timing, event ordering, missing fields and terminal state against a recorded test, then retain fixtures for repeatable visual QA.

## Appendix B · Review protocol

### Screenshots and behavioral checkpoints

Use the eight provided 1440×900 captures as continuity references. Retain the original files. For each new screenshot record width, height, pixel ratio, browser, source, seed, selected entity, simulated time/event and step. Freeze the fixture clock and camera for comparisons. Let fonts settle and pause motion. Test animation separately. Do not hide a changed result behind a screenshot mask.

| Original reference | Preserve | Additional capture |
|---|---|---|
| mission-control.png | Warehouse, inspector, timeline, guide | Narrow view, plan fallback, deviation and follow-up due |
| machine-parts.png | Labeled model and controller selection | Exploded view, change preview and invalid import |
| capability-vs-permission.png | Independent ability and permission columns | Pre-discovery unknown and post-discovery CAP-07 trace |
| lab-upgrade-comparison.png | Matched branch views | First meaningful difference, terminal result and aborted replay |
| lab-required-tests.png | Both enforced outcomes | Changed environment, selection rationale and coverage |
| assurance-impact.png | Ordered dependencies and explanation | Assumption list, unknown coverage and policy impact |
| release-review.png | Eligibility separate from reviewer | Missing evidence, rejection and stale review |
| passports.png | Two scoped paper records | Unchanged historical evidence with a new site held |

Also capture welcome, rule editor, a missed benchmark test, audit history and presentation mode. Capture essential flows at 1440×900, 1280×800 and 390×844. Check reflow at 1024×768 and 720×960. Verify key controls at 200% zoom, with keyboard, reduced motion and unavailable WebGL. Use accessible text labels for data points and graph details. Preserve focus after rerenders. Check contrast against a 4.5:1 target for normal text and 3:1 for large text and meaningful interface boundaries. Report actual measurements or mark untested.

### State coverage

| Area | Deliberately exercise | Expected recovery |
|---|---|---|
| Workspace | Loading, no data, filtered empty, expired, service unavailable, reset cancelled | Retry, clear filter, restart or keep session as appropriate |
| Simulation | Initializing, ready, running, paused, replay, ended, missing renderer, source disconnected | Resume, select 2D, reopen recorded trace, retry without fabricating telemetry |
| Experiment | Draft, invalid input, queued, cancelled, partial, pass, fail, inconclusive | Fix field, clone inputs or rerun with coherent history |
| Policy and graph | Draft, conflict, missing context, superseded version, broken reference, unknown dependency | Preview, correct references, hold or request full coverage |
| Evidence | Applicable, reused, stale, expired, insufficient, unknown source | Inspect exact reason and create the appropriate test |
| Decision | Held, eligible, cancelled, rejected, stale review, approved, under review, suspended, expired, revoked | Refresh scope or gather new evidence. Historical decisions remain inspectable. |
| Incident | Detected, rejected, expired proposal, sent, unacknowledged, recovered, check due, resolved | Show last observed state, permitted follow-up and audit history |

### Claude Code verification after design review

Use Playwright for independent browser checks. Drive accessible roles and names, adding stable data identifiers where the map, graph or timeline cannot otherwise be addressed. Assert user-visible values against expected fixtures maintained separately from the rendering functions. Run the normal guided path, free exploration, unknown context, stale review, failed control, cancelled experiment, benchmark mismatch, wrong site, incident rejection and reset. Verify recorded evidence and persisted side effects through a trusted test interface. Use two browser contexts for visitor isolation and two review windows for concurrent changes. Verify reload, deep links, bad IDs, lost connectivity, keyboard navigation, responsive layout and console errors. Test Chromium, Firefox and WebKit where available. A narrow browser window alone does not establish physical device support.

Capture deterministic visual states and trace/video on failure. Compare only against reviewed references. Investigate layout shifts, clipped text, accidental hidden controls, stale counts and inconsistent selection. Do not update baselines automatically. For real simulation, evaluate recorded observations independently of controller success or frontend verdicts. Preserve separate evidence for deployed app, toolkit usage, cloud costs, video, article and repository. None of these engineering results are claimed by this design brief.

## Appendix C · Coverage register

The twelve requested additions fit into the existing product structure. Screen IDs identify locations. M numbers identify the v1.3 modules. PG IDs remain the functional reference. The phases here order design work only.

| Addition | Where | Step | Proof to request |
|---|---|---|---|
| 01 Machine Registry and Configuration Editor | S03 | 1A | Two seeded machines remain two after fork |
| 02 Capability Explorer and Composite Discovery | S03 | 1B | Trace proves newly observed outcome while permission stays denied |
| 03 Visual Policy Editor and Control Registry | S05 | 4A | Draft versus published decision and control scope |
| 04 Assumption Registry and Editor | S06 | 4A | AS-04 shown for both versions with provenance |
| 05 Mission and Environment Editor | S04 | 2A | Edited site and zone create a separate snapshot |
| 06 Advanced Experiment Builder | S04 | 2A–2B | Single-variable comparison and confounded case |
| 07 Scenario Catalog and Validation Runner | S10 | 3A | Mandatory checks and cancelled run |
| 08 Validation Coverage Matrix | S10 | 3A | Inspect a cell and return to the same comparison |
| 09 Independent Benchmark | S10 | 3B | Deliberate omission is detected |
| 10 Evidence Trust and Provenance Inspector | S07 | 4B | Original outcome and current applicability differ |
| 11 Authorization Reassessment and History | S07 | 0B, 4B | Approval snapshot preserved, new site held |
| 12 Governance Activity and Audit | S11 | 4C | Reconstruct upgrade through reassessment |

### All 30 planned features

| v1.3 module | Features | Design step and engineering boundary |
|---|---|---|
| M01 | PG-01, PG-25 | 0A, 5A, 5B. Studio, isolated session UX. Real Amplify, portable core, schemas and server isolation belong to engineering. |
| M02 | PG-02, PG-03 | 1A–1B. Portable manifest, capability discovery, composition and change. |
| M03 | PG-04, PG-23 | 2A–2B, 4A. Versioned decisions and enforcement trace. Engineering intercepts simulated proposals. |
| M04 | PG-05, PG-06 | 3A, 4A. Registry, dependency reasoning, invalidation and incremental selection. |
| M05 | PG-07, PG-19, PG-20, PG-21, PG-22, PG-24 | 0B, 2A–2B. Scene, editor, provenance, controller states and replay. Engine choice and physics remain unverified. |
| M06 | PG-08, PG-09, PG-16 | 3A–3B, 4B. Scenario coverage, trust and independent benchmark. Engineering runs the actual reference suite. |
| M06 optional | PG-26, PG-29 | X1. Isolated campaigns and multi-variant remediation comparison. |
| M07 | PG-10, PG-11 | 0B, 4B. Scoped review and immutable passport. Trusted gate and concurrent transaction tests remain engineering work. |
| M08 | PG-12, PG-30 | 4A–4C, 5A. Audit, operational follow-up and self-guided journey. |
| M09 optional | PG-13, PG-14, PG-15, PG-27, PG-28 | X1–X2. Advisor, change ingestion, scenario packs and one candidate AI path. |
| M10 | PG-17, PG-18 | 5B. Browser QA design and handoff, with deployment verification and submission evidence outside the Artifact. |

### Recovery prompt

> Pause feature expansion. Compare this version with the last working checkpoint I supplied. Identify the smallest source or state change that broke the named interaction. Restore the lost behavior while retaining unrelated accepted changes. Do not recreate the project, remove the 3D assets, change IDs or replace failing behavior with a screenshot. Recheck the failing case, its immediately preceding and following steps, the original four presets and the smoke journey. Return the recovered Artifact, changed files, exact checks performed and remaining uncertainty. If the last working source is missing, name the file you need before editing.

### Prompt for resuming a new conversation

> I am attaching the latest working PhysicalGuard source, the master extension brief and the single next-step prompt. Use the latest working source as the baseline. Read the brief for context, confirm that the previously completed steps still exist, and perform only the attached step. The archived original is recovery material. Never overwrite newer work with it. Preserve the same project, design tokens and interactions. Report any source mismatch before applying changes.
