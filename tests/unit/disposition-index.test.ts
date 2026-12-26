import { test } from "node:test";
import assert from "node:assert/strict";
import { DispositionIndex } from "@physicalguard/assurance";

const v1: import("@physicalguard/assurance").TargetFingerprint = { revision: "v1", policyVersion: "POL-02" };
const v2: import("@physicalguard/assurance").TargetFingerprint = { revision: "v2", policyVersion: "POL-02" };

test("EV-101 depends on the controller and goes stale for v2, while matching camera-only EV-104 can transfer", () => {
  const index = new DispositionIndex();

  const ev101v1 = index.project("EV-101", v1, { originalResult: "passed", impacted: false, compatible: true });
  assert.equal(ev101v1.disposition, "reusable");

  const ev101v2 = index.project("EV-101", v2, { originalResult: "passed", impacted: true, compatible: true });
  assert.equal(ev101v2.disposition, "stale", "EV-101 depends on the controller, which changed for v2");
  assert.equal(ev101v2.originalResult, "passed", "the old decision and original test outcome stay unchanged");

  const ev104v2 = index.project("EV-104", v2, { originalResult: "passed", impacted: false, compatible: true });
  assert.equal(ev104v2.disposition, "reusable", "EV-104 only depends on the camera, which did not change, so it transfers to v2");
});

test("missing EV-104 cannot be marked reusable based on an existing fork, even after the reuse index already cached it", () => {
  const index = new DispositionIndex();
  const cachedReusable = index.project("EV-104", v2, { originalResult: "passed", impacted: false, compatible: true });
  assert.equal(cachedReusable.disposition, "reusable");

  index.markRemoved("EV-104");
  const afterRemoval = index.project("EV-104", v2, { originalResult: "passed", impacted: false, compatible: true });
  assert.equal(afterRemoval.disposition, "missing", "a prior cached fork cannot keep reporting reusable once the evidence is gone");
  assert.equal(afterRemoval.originalResult, "unavailable");
});

test("an incompatible required dependency is reported even when the target is otherwise unaffected by any change", () => {
  const index = new DispositionIndex();
  const result = index.project("EV-110", v1, { originalResult: "passed", impacted: false, compatible: false, compatibilityReasons: ["camera firmware version differs"] });
  assert.equal(result.disposition, "incompatible");
  assert.deepEqual(result.reasons, ["camera firmware version differs"]);
});

test("a stale candidate projection leaves the original passed outcome visible, never overwritten", () => {
  const index = new DispositionIndex();
  const result = index.project("EV-101", v2, { originalResult: "passed", impacted: true, compatible: true });
  assert.equal(result.disposition, "stale");
  assert.equal(result.originalResult, "passed");
});

test("invalidate forces a fresh projection on policy change instead of serving a stale cache entry", () => {
  const index = new DispositionIndex();
  const first = index.project("EV-104", v1, { originalResult: "passed", impacted: false, compatible: true });
  assert.equal(first.disposition, "reusable");

  index.invalidate("EV-104", v1);
  const afterPolicyChange = index.project("EV-104", v1, { originalResult: "passed", impacted: false, compatible: false });
  assert.equal(afterPolicyChange.disposition, "incompatible", "a genuinely different candidate input is freshly evaluated, not served from cache");
});
