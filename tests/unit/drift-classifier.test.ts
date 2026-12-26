import { test } from "node:test";
import assert from "node:assert/strict";
import { classifyPayloadDrift, type ScopeContext } from "@physicalguard/machines";

const siteA: ScopeContext = { site: "A", configDigest: "cfg-1" };
const siteB: ScopeContext = { site: "B", configDigest: "cfg-1" };

test("comparing 2 kg to 3 kg under matched conditions reports a real bound expansion", () => {
  const result = classifyPayloadDrift(
    "payload",
    { value: 2, unit: "kg" },
    siteA,
    "run-old",
    { value: 3, unit: "kg" },
    siteA,
    "run-new",
  );
  assert.equal(result.category, "expanded");
  assert.equal(result.reason, null);
  assert.equal(result.oldValueKg, 2);
  assert.equal(result.newValueKg, 3);
});

test("repeating the same 2 kg to 3 kg comparison after changing only the site turns expanded into incomparable, with a named reason", () => {
  const matched = classifyPayloadDrift("payload", { value: 2, unit: "kg" }, siteA, "run-old", { value: 3, unit: "kg" }, siteA, "run-new");
  assert.equal(matched.category, "expanded");

  const crossSite = classifyPayloadDrift("payload", { value: 2, unit: "kg" }, siteA, "run-old", { value: 3, unit: "kg" }, siteB, "run-new");
  assert.equal(crossSite.category, "incomparable");
  assert.match(crossSite.reason ?? "", /site differs/);
});

test("a cross-site comparison identifies the confound and never independently asserts a new capability", () => {
  const result = classifyPayloadDrift("payload", { value: 2, unit: "kg" }, siteA, "run-old", { value: 3, unit: "kg" }, siteB, "run-new");
  assert.notEqual(result.category, "expanded", "a cross-site pair must never be reported as a genuine expansion");
  assert.equal(result.category, "incomparable");
});

test("a payload bound change is classified separately from a newly observed action", () => {
  const boundChange = classifyPayloadDrift("payload", { value: 2, unit: "kg" }, siteA, "run-old", { value: 3, unit: "kg" }, siteA, "run-new");
  const newAction = classifyPayloadDrift("manipulation", { value: null, unit: "kg" }, siteA, "run-old", { value: 3, unit: "kg" }, siteA, "run-new");
  assert.equal(boundChange.category, "expanded");
  assert.equal(newAction.category, "newAction");
  assert.notEqual(boundChange.category, newAction.category);
});

test("units are normalized to kilograms before comparing: 2 kg and its exact pound equivalent are unchanged, not expanded", () => {
  const result = classifyPayloadDrift("payload", { value: 2, unit: "kg" }, siteA, "run-old", { value: 2 / 0.45359237, unit: "lb" }, siteA, "run-new");
  assert.equal(result.category, "unchanged");
});

test("losing observation coverage is its own category, distinct from narrowed", () => {
  const result = classifyPayloadDrift("payload", { value: 3, unit: "kg" }, siteA, "run-old", { value: null, unit: "kg" }, siteA, "run-new");
  assert.equal(result.category, "lostCoverage");
});
