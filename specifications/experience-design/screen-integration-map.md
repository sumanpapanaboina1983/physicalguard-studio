# Extend existing views

Paths are relative to apps/studio unless stated. Follow js/app.js for actions. The optional adapter is injected by tools/build.mjs. See [all source targets](../source-map.md) and [Claude handoff](../../apps/studio/design/HANDOFF.md).

| Area | Existing seam or planned extension | Feature IDs |
|---|---|---|
| docs | Delivery record · specifications/hackathon and evidence/hackathon-compliance. Use existing public landing links if applicable. No administrative screens. | D00-F01, D00-F02, PG-18.2, PG-18.3, PG-18.4 |
| shell | S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. | D00-F03, D00-F04, D00-F05, D00-F07, D01-F01, D01-F02, PG-17.4 |
| core | Domain layer · packages/core/src and packages/contracts/src. Keep browser and SQL imports out. Exercise functions directly and through apps/api/src. | D00-F06 |
| ci | CI / verification · tests and evidence. Exercise the actual app and keep internal reports outside public navigation. | D00-F08, PG-17.1, PG-17.2 |
| ops | Operator runbook · infrastructure and evidence/deployment-verification. Surface only user-relevant availability or fallback in V.shell. | D00-F09, RT-08, PG-17.3, PG-18.1 |
| map | S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated. | D01-F03, D01-F04, D01-F07, PG-07, RT-01 |
| lab | S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. | D01-F05, PG-20, PG-21, PG-22, PG-19, PG-24, D02-F07, PG-15, PG-23.1, PG-26, PG-27, PG-28 |
| graph | S06 · #assurance in js/views-trust.js V.assurance, V.impact, V.asm and V.asmEdit. Use the existing graph, list, versioned assumption form and node inspector. | D01-F06, PG-05.1, PG-05.2, PG-06.1, PG-06.3 |
| guide | S01/S02 · js/views.js V.guide and V.presenter with PG.steps in engine.js. Preserve #guideGo and existing g-* actions, benchmark, review and challenge. Test backtracking without repeated side effects. | D01-F08 |
| machine | S03 · #machines in js/views-machines.js V.registry, V.regForm, V.machine, V.mConf and V.partList. Bind versioned manifests to the existing editor, fork and part inspector. | PG-02.1, PG-02.2, PG-02.3, PG-02.4, PG-14 |
| caps | S03 · #machines in js/views-machines.js V.mCaps and V.explorer. Preserve trace drill-down, declared versus observed capabilities, composition and separate permission state. | PG-03.1, PG-03.2, PG-03.3, PG-03.4 |
| policy | S05 · #policies in js/views-trust.js V.polTest, V.polLib, V.polEdit and V.ctrl3. Reuse draft, version and control views. Confirm published version on the next run. | PG-04.1, PG-04.2, PG-04.3, PG-23.2, D04-F06 |
| incident | S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. | RT-02, RT-03, RT-04, RT-05, RT-06, RT-07, RT-09, PG-13.2 |
| ledger | S07 · #evidence in js/views-trust.js V.evidence. Extend the existing ledger and replay links. Keep diagnostic results separate from authoritative evidence. | PG-06.2, PG-06.4, PG-09.1, PG-09.2 |
| validation | S10 · #lab → Validation in js/views-lab.js V.validation, V.vCat and V.vCov. Bind the existing catalog, selection and coverage panels to measured results and show unknowns. | PG-08.1, PG-08.2, PG-08.3, PG-08.4 |
| benchmark | S10 · #lab → Validation → Benchmark in js/views-lab.js V.vBench with js/catalog.js. Pin the comparison scope and distinguish the demo catalog from real test timings. | PG-16, PG-29 |
| review | S07 · #evidence in js/views-trust.js V.evidence and js/views.js V.dlgApprove. Recheck stale scope server-side on #approveOk. Preserve #ack and rejection. | PG-10.1, PG-11.1 |
| passport | S07 · #evidence → Passports and Challenge in js/views-trust.js. Preserve PG.passportJSON, frozen evidence and separate current standing. Keep site, loss and expiry distinct. | PG-11.2, PG-11.3 |
| audit | S11 · #evidence → Activity in js/views-trust.js V.evidence. Keep existing filters, links and chronology. Replace fixture entries with scoped server records incrementally. | D08-F07 |
| advisor | S09 · Planned contextual drawer inside js/views.js V.shell. No Copilot screen is included. Use packages/advisory and adapters/ai. Expose citations and keep actions advisory. | PG-13.1, PG-13.3, D09-F06 |
