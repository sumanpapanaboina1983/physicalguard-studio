import { test } from "node:test";
import assert from "node:assert/strict";
import { fresh } from "../helpers/studio.ts";

function assertAction(result: { action: string; issuesPassport: boolean }, action: string) {
  assert.equal(result.action, action);
  assert.equal(result.issuesPassport, false);
}

test("the decision table maps exactly onto the real guide chapter resolver", () => {
  const p = fresh();
  assertAction(p.resolveGuideChapterAction({ requested: "review", completedChecks: false, approved: false }), "explainBlockers");
  assertAction(p.resolveGuideChapterAction({ requested: "review", completedChecks: true, approved: false }), "openReview");
  assertAction(p.resolveGuideChapterAction({ requested: "review", completedChecks: true, approved: true }), "showHistory");
  assertAction(p.resolveGuideChapterAction({ requested: "siteB", completedChecks: true, approved: true }), "checkScope");
});

test("chapter navigation alone never issues a passport, for every row of the resolver", () => {
  const p = fresh();
  for (const requested of ["review", "siteB"]) {
    for (const completedChecks of [true, false]) {
      for (const approved of [true, false]) {
        const result = p.resolveGuideChapterAction({ requested, completedChecks, approved });
        assert.equal(result.issuesPassport, false, "a chapter resolution never issues evidence on its own");
      }
    }
  }
});

test("replaying the approval chapter after a passport already exists never duplicates the decision: PG.issue is idempotent per review key, matching showHistory's intent", () => {
  const p = fresh();
  p.S.bound = true;
  for (const mission of ["M-001", "M-002"]) p.recordRun(p.scopeOf({ cfg: "v2", mission, control: "enforce", env: "ENV-01", seed: 42 }));
  p.S.bench = p.runBenchmark();
  assert.equal(p.release().status, "eligible");

  const key = p.reviewKey("v2");
  const firstId = p.issue("v2", key);
  assert.ok(firstId, "the first confirmation issues a real passport");

  // Simulate revisiting the Decide chapter and triggering the same action again
  // (as a presenter back-navigation or a replayed keyboard journey would).
  const secondAttempt = p.issue("v2", key);
  assert.equal(secondAttempt, firstId, "a replayed approval under the same reviewed key returns the exact same receipt, never a new one");

  const passportsForV2 = p.S.passports.filter((x: { cfg: string; by: string | null }) => x.cfg === "v2" && !x.by);
  assert.equal(passportsForV2.length, 1, "exactly one active passport exists after revisiting, never two, and none was superseded by the replay");

  const resolved = p.resolveGuideChapterAction({ requested: "review", completedChecks: true, approved: true });
  assert.equal(resolved.action, "showHistory", "the chapter now resolves to showing the existing history, not reopening review");
});

test("a Warehouse B request from within the guide is routed to its own scope check before approval status is even considered", () => {
  const p = fresh();
  const result = p.resolveGuideChapterAction({ requested: "siteB", completedChecks: false, approved: false });
  assert.equal(result.action, "checkScope", "site requests never fall through to explainBlockers even when checks are incomplete");
});
