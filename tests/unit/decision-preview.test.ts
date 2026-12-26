import { test } from "node:test";
import assert from "node:assert/strict";
import { DecisionPreview, evaluate, type PolicyRule, type PolicyRequest } from "@physicalguard/policy";

const restrictedDeny: PolicyRule = { ruleId: "R-restrict", effect: "deny", predicate: { site: "A", action: "retrieve", requiredControl: null } };
const request: PolicyRequest = { site: "A", action: "retrieve", controlsSatisfied: new Set() };

test("testing one candidate in lab and floor surfaces shows the same underlying denial projected differently, with zero writes either way", () => {
  const preview = new DecisionPreview();
  const lab = preview.preview("lab", [restrictedDeny], request, 1, "digest-1", false);
  const floor = preview.preview("floor", [restrictedDeny], request, 1, "digest-2", false);
  assert.equal(lab.preview, "wouldDeny");
  assert.equal(floor.preview, "deny");
  assert.equal(lab.writes, 0);
  assert.equal(floor.writes, 0);
});

test("toggling a hypothetical authorization on and off changes the preview without ever touching the real rule list", () => {
  const preview = new DecisionPreview();
  const rulesBefore = JSON.stringify([restrictedDeny]);

  const withoutGrant = preview.preview("floor", [restrictedDeny], request, 1, "digest-a", false);
  assert.equal(withoutGrant.preview, "deny");

  const withGrant = preview.preview("floor", [restrictedDeny], request, 1, "digest-b", true);
  assert.equal(withGrant.preview, "deny", "a deny still wins over a hypothetical allow overlay — it is appended, not inserted ahead");
  assert.deepEqual(withGrant.hypotheticalFacts, ["grant"]);

  assert.equal(JSON.stringify([restrictedDeny]), rulesBefore, "the real rule list is never mutated by a hypothetical");
});

test("reloading actual controls afterward reflects the genuine decision, with no trace of the earlier hypothetical", () => {
  const preview = new DecisionPreview();
  const withGrant = preview.preview("lab", [restrictedDeny], request, 1, "digest-grant", true);
  assert.equal(withGrant.hypotheticalFacts.length, 1);

  const reloaded = preview.preview("lab", [restrictedDeny], request, 1, "digest-reload", false);
  assert.equal(reloaded.hypotheticalFacts.length, 0, "reloading actual controls shows no hypothetical facts");
  assert.equal(reloaded.preview, "wouldDeny");

  const realReceipt = evaluate([restrictedDeny], request, 1, "digest-real");
  assert.equal(realReceipt.decision, "deny", "the real evaluator's own decision is untouched by any hypothetical preview");
});

test("changing the hypothetical grant in lab, then switching to floor, then inspecting from another preview instance never carries the hypothetical across", () => {
  const sessionA = new DecisionPreview();
  const inLab = sessionA.preview("lab", [restrictedDeny], request, 1, "digest-x", true);
  assert.equal(inLab.preview, "wouldDeny", "the lab surface projects the same underlying deny as wouldDeny, even with a hypothetical grant that loses to it");

  const switchedToFloor = sessionA.preview("floor", [restrictedDeny], request, 1, "digest-y", false);
  assert.equal(switchedToFloor.preview, "deny");
  assert.equal(switchedToFloor.hypotheticalFacts.length, 0);

  const fromAnotherSession = new DecisionPreview();
  const fingerprint = fromAnotherSession.preview("floor", [restrictedDeny], request, 1, "digest-z", false);
  assert.equal(fingerprint.preview, "deny", "a completely separate preview instance sees the same real decision, unaffected by the first session's hypothetical");
});

test("a cache hit is scoped to the exact form inputs and never served after any one of them changes", () => {
  const preview = new DecisionPreview();
  const first = preview.preview("floor", [restrictedDeny], request, 1, "digest-same", false);
  const sameInputs = preview.preview("floor", [restrictedDeny], request, 1, "digest-same", false);
  assert.equal(sameInputs, first, "the identical form inputs reuse the cached trace object");

  const changedGrant = preview.preview("floor", [restrictedDeny], request, 1, "digest-same", true);
  assert.notEqual(changedGrant, first, "changing just the hypothetical grant invalidates the cache entry");
});
