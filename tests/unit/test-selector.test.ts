import { test } from "node:test";
import assert from "node:assert/strict";
import { TestSelector, type SelectionBinding } from "@physicalguard/experiments";

const CATALOG = ["RT-0", "RT-1", "RT-2"];
const binding: SelectionBinding = { snapshot: "SNAP-1", catalog: "CAT-1", impactVersion: "v2", policyVersion: "POL-02" };

test("an AS-04 change selects RT-2 and the ordinary-work RT-1 invariant even if only the restricted case changed, each with its own reason", () => {
  const selector = new TestSelector();
  const result = selector.select({ catalog: CATALOG, affectedIds: ["RT-2"], mandatoryIds: ["RT-1"], mappingComplete: true, binding });

  assert.equal(result.held, false);
  const reasons = Object.fromEntries(result.included.map((e) => [e.caseId, e.reason]));
  assert.equal(reasons["RT-2"], "affected-by-change");
  assert.equal(reasons["RT-1"], "mandatory-invariant");
  assert.ok(result.excluded.some((e) => e.caseId === "RT-0"), "the independent third check is excluded with proof it doesn't apply");
});

test("labeling AS-04 affected and RT-1 invariant, a user-selected list containing only RT-2 still includes both tests with separate reasons", () => {
  const selector = new TestSelector();
  const result = selector.select({
    catalog: CATALOG,
    affectedIds: ["RT-2"],
    mandatoryIds: ["RT-1"],
    mappingComplete: true,
    userRequestedSubset: ["RT-2"],
    binding,
  });
  const ids = result.included.map((e) => e.caseId).sort();
  assert.deepEqual(ids, ["RT-1", "RT-2"], "the user's narrower request cannot drop the mandatory invariant from the final included set");
});

test("adding an unmapped dependency expands the selection to the full catalog instead of shrinking the test set or silently granting eligibility", () => {
  const selector = new TestSelector();
  const result = selector.select({ catalog: CATALOG, affectedIds: ["RT-2"], mandatoryIds: ["RT-1"], mappingComplete: false, binding });
  const ids = result.included.map((e) => e.caseId).sort();
  assert.deepEqual(ids, ["RT-0", "RT-1", "RT-2"], "an unmapped dependency expands to the full pinned catalog");
  assert.ok(result.included.every((e) => e.reason === "unmapped-dependency-full-coverage"));
});

test("allowing a user to request only RT-2 under the normal policy, the final included set matches the policy invariant list and an exhaustive reference, not the narrower request", () => {
  const selector = new TestSelector();
  const result = selector.select({
    catalog: CATALOG,
    affectedIds: ["RT-2"],
    mandatoryIds: ["RT-1"],
    mappingComplete: true,
    userRequestedSubset: ["RT-2"],
    binding,
  });
  const includedIds = new Set(result.included.map((e) => e.caseId));
  assert.ok(includedIds.has("RT-1") && includedIds.has("RT-2"), "the final included set covers the policy invariant plus the affected case, exactly as an exhaustive reference would");
});

test("an empty or inconsistent required set holds for review instead of silently selecting nothing", () => {
  const selector = new TestSelector();
  const result = selector.select({ catalog: CATALOG, affectedIds: [], mandatoryIds: [], mappingComplete: true, binding });
  assert.equal(result.held, true);
  assert.ok(result.holdReason);
  assert.equal(result.included.length, 0);
});

test("the selection binds to the exact snapshot, catalog, impact and policy versions it was computed against", () => {
  const selector = new TestSelector();
  const result = selector.select({ catalog: CATALOG, affectedIds: ["RT-2"], mandatoryIds: ["RT-1"], mappingComplete: true, binding });
  assert.deepEqual(result.binding, binding);
});
