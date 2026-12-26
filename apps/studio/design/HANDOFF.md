# Handoff

Status: proposed design, **not yet approved by the owner**. Built against brief v3.0, steps 0A to 5B. X1 and X2 are not started.

## Checkpoints
1. `physicalguard-ui-prototype.zip`, the original, SHA-256 f20962c3572410bd265bdf5001a2bc36c0e4596c8060d93caa84754a274a9262 (verified)
2. `physicalguard-v2-checkpoint.zip`
3. This package, v3

## What changed since v2
- A run is now a record: frozen scope, timed observations, events and a terminal state. Verdicts are read from it.
- Policies are structured rules. A denial always wins. Unmatched and incomplete requests are held.
- Environments are editable snapshots. A larger restricted zone changes decisions.
- 32 scenarios execute. Two of them point at seeded component records and cannot be executed here.
- Reviews can be rejected with a reason, and go stale if anything they rest on changes.
- A request for another site is judged separately and leaves the original approval alone.
- Machine registry, manifests, assumption versions, activity log, presenter mode.

## Rules to keep
1. Capability and permission are separate.
2. A failed attempt is never proof of inability.
3. Proposed, approved, sent, acknowledged and observed are different things.
4. Observe-only, stopped, imported and inconclusive runs never satisfy a required test.
5. Eligible is not approved. Approval never deploys.
6. A passport copies its evidence once. Only its standing is recalculated.
7. Nothing carries over between sites.
8. An incident is closed by evidence and a person, not by getting back to work.
9. Going back in presenter mode, and replaying, never records anything.

## Decisions for the owner
- Approve or change the captures in `screenshots/proposed-v3`.
- Whether Validation and Activity should move to the main navigation later.

## Known limits
- Warehouse B reuses the Warehouse A layout.
- One candidate at a time. Controller 5.0.0-rc1 is shown but has no fixture.
- The policy editor covers version, site, stock, decision and one control. No actor or time-of-day fields.
- Coverage of the graph editor: assumptions can be edited, graph links cannot.
- An older saved session is not migrated. It starts fresh and says so in the activity log.
- Session time is the browser clock, and there is no session expiry.
