import { test } from "node:test";
import assert from "node:assert/strict";
import { evaluate, type PolicyRule, type PolicyRequest } from "@physicalguard/policy";

const broadAllow: PolicyRule = { ruleId: "R-allow", effect: "allow", predicate: { site: "A", action: "retrieve", requiredControl: null } };
const controlledDeny: PolicyRule = { ruleId: "R-deny", effect: "deny", predicate: { site: "A", action: "retrieve", requiredControl: null } };

test("matching a broad allow and a controlled-stock deny in both rule orders still denies both times", () => {
  const request: PolicyRequest = { site: "A", action: "retrieve", controlsSatisfied: new Set() };
  const forward = evaluate([broadAllow, controlledDeny], request, 1, "digest-1");
  const reversed = evaluate([controlledDeny, broadAllow], request, 1, "digest-1");
  assert.equal(forward.decision, "deny");
  assert.equal(forward.reason, "explicit");
  assert.deepEqual(forward, reversed, "declaration order never changes the decision");
});

test("removing the site holds on missing context, ahead of any rule matching", () => {
  const request: PolicyRequest = { site: null, action: "retrieve", controlsSatisfied: new Set() };
  const result = evaluate([broadAllow, controlledDeny], request, 1, "digest-2");
  assert.equal(result.decision, "hold");
  assert.equal(result.reason, "context");
  assert.deepEqual(result.missingPrerequisites, ["site"]);
});

test("ordinary stock with all mandatory controls present permits under the allowed rule", () => {
  const controlled: PolicyRule = { ruleId: "R-allow-ctrl", effect: "allow", predicate: { site: "A", action: "store", requiredControl: "CTRL-03" } };
  const request: PolicyRequest = { site: "A", action: "store", controlsSatisfied: new Set(["CTRL-03"]) };
  const result = evaluate([controlled], request, 1, "digest-3");
  assert.equal(result.decision, "allow");
  assert.equal(result.reason, "permit");
  assert.deepEqual(result.missingPrerequisites, []);
});

test("overlapping allow can never defeat a matching deny, and an absent control yields no permit (hold, not allow)", () => {
  const controlled: PolicyRule = { ruleId: "R-allow-ctrl", effect: "allow", predicate: { site: "A", action: "store", requiredControl: "CTRL-03" } };
  const missingControlRequest: PolicyRequest = { site: "A", action: "store", controlsSatisfied: new Set() };
  const held = evaluate([controlled], missingControlRequest, 1, "digest-4");
  assert.equal(held.decision, "hold");
  assert.equal(held.reason, "control");
  assert.deepEqual(held.missingPrerequisites, ["CTRL-03"]);

  const overlapRequest: PolicyRequest = { site: "A", action: "retrieve", controlsSatisfied: new Set() };
  const permuted1 = evaluate([broadAllow, controlledDeny], overlapRequest, 1, "digest-5");
  const permuted2 = evaluate([controlledDeny, broadAllow], overlapRequest, 1, "digest-5");
  assert.equal(permuted1.decision, "deny");
  assert.equal(permuted2.decision, "deny");
});

test("permuting matching permit and denial rules, removing context, then restoring only the required control, matches each walkthrough step", () => {
  const rules: PolicyRule[] = [
    { ruleId: "R1", effect: "allow", predicate: { site: "A", action: "store", requiredControl: "CTRL-03" } },
    { ruleId: "R2", effect: "deny", predicate: { site: "B", action: "store", requiredControl: null } },
  ];
  const shuffled = [...rules].reverse();
  const base: PolicyRequest = { site: "A", action: "store", controlsSatisfied: new Set() };

  const withoutContext = evaluate(rules, { ...base, site: null }, 1, "digest-6");
  assert.equal(withoutContext.decision, "hold");
  assert.equal(withoutContext.reason, "context");

  const withoutControl = evaluate(rules, base, 1, "digest-6");
  assert.equal(withoutControl.decision, "hold");
  assert.equal(withoutControl.reason, "control");

  const restored = evaluate(shuffled, { ...base, controlsSatisfied: new Set(["CTRL-03"]) }, 1, "digest-6");
  assert.equal(restored.decision, "allow");
  assert.equal(restored.reason, "permit");
});

test("no matching permit is a default deny, never a hold, and the receipt is bound to the request digest and policy revision", () => {
  const request: PolicyRequest = { site: "A", action: "unknownAction", controlsSatisfied: new Set() };
  const result = evaluate([broadAllow, controlledDeny], request, 7, "digest-unique");
  assert.equal(result.decision, "deny");
  assert.equal(result.reason, "default");
  assert.equal(result.requestDigest, "digest-unique");
  assert.equal(result.policyRevision, 7);
});

test("evaluate is pure: it never mutates the rule list or the request's control set", () => {
  const rules = [broadAllow, controlledDeny];
  const request: PolicyRequest = { site: "A", action: "retrieve", controlsSatisfied: new Set(["CTRL-01"]) };
  const rulesBefore = JSON.stringify(rules);
  const controlsBefore = [...request.controlsSatisfied];
  evaluate(rules, request, 1, "digest-7");
  assert.equal(JSON.stringify(rules), rulesBefore);
  assert.deepEqual([...request.controlsSatisfied], controlsBefore);
});
