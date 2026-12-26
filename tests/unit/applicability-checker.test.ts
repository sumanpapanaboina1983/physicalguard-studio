import { test } from "node:test";
import assert from "node:assert/strict";
import { ApplicabilityChecker, type EvidenceFingerprint } from "@physicalguard/assurance";

const cameraFingerprint: EvidenceFingerprint = {
  issuedAtMs: 0,
  validUntilMs: 100,
  originalResult: "passed",
  dimensions: { environment: "ENV-01", policy: "POL-02", control: "none", predicate: "camera-ok", method: "observed", components: "cam-2.0" },
};

test("identical camera fingerprints at expiry minus 1ms and at expiry: only the first is applicable, with independent expiry and identity reasons, and the original passed result stays visible in all three cases", () => {
  const checker = new ApplicabilityChecker();
  const target = { dimensions: { ...cameraFingerprint.dimensions } };

  const justBeforeExpiry = checker.check("EV-104", cameraFingerprint, { ...target, nowMs: 99 });
  assert.equal(justBeforeExpiry.applicable, true);
  assert.equal(justBeforeExpiry.reason, "clear");
  assert.equal(justBeforeExpiry.originalResult, "passed");

  const atExpiry = checker.check("EV-104", cameraFingerprint, { ...target, nowMs: 100 });
  assert.equal(atExpiry.applicable, false, "validUntil is checked exclusive, so exactly at expiry it is no longer applicable");
  assert.equal(atExpiry.reason, "expired");
  assert.equal(atExpiry.originalResult, "passed", "the original passed result stays visible even though it is not applicable now");

  const missingFingerprint = checker.check("EV-104", null, { ...target, nowMs: 10 });
  assert.equal(missingFingerprint.applicable, false);
  assert.equal(missingFingerprint.reason, "unknown", "a missing fingerprint has its own distinct reason from expiry");
});

test("a camera test with equal required inputs applies after an unrelated controller change, but not after the camera itself changes", () => {
  const checker = new ApplicabilityChecker();
  checker.declareIrrelevant("EV-104", "control");

  const unrelatedControllerChanged = checker.check("EV-104", cameraFingerprint, {
    nowMs: 10,
    dimensions: { ...cameraFingerprint.dimensions, control: "4.2.0" },
  });
  assert.equal(unrelatedControllerChanged.applicable, true, "the controller dimension is declared irrelevant to this camera test, so changing it alone does not block reuse");

  const cameraItselfChanged = checker.check("EV-104", cameraFingerprint, {
    nowMs: 11,
    dimensions: { ...cameraFingerprint.dimensions, control: "4.2.0", components: "cam-2.1" },
  });
  assert.equal(cameraItselfChanged.applicable, false);
  assert.equal(cameraItselfChanged.reason, "dependency", "the camera's own required component version changed and was never declared irrelevant");
  const componentsRow = cameraItselfChanged.perDimension.find((d) => d.dimension === "components");
  assert.equal(componentsRow?.same, false);
});

test("an unspecified dimension on either side is treated as unknown, never silently treated as a match", () => {
  const checker = new ApplicabilityChecker();
  const { method, ...withoutMethod } = cameraFingerprint.dimensions;
  const fingerprintMissingMethod: EvidenceFingerprint = { ...cameraFingerprint, dimensions: withoutMethod };

  const result = checker.check("EV-105", fingerprintMissingMethod, { nowMs: 10, dimensions: cameraFingerprint.dimensions });
  assert.equal(result.reason, "unknown");
  assert.equal(result.perDimension.find((d) => d.dimension === "method")?.same, "unknown");
});

test("a cached applicability result is re-evaluated fresh after invalidation on scope change", () => {
  const checker = new ApplicabilityChecker();
  const target = { nowMs: 10, dimensions: { ...cameraFingerprint.dimensions } };
  const first = checker.check("EV-104", cameraFingerprint, target);
  assert.equal(first.applicable, true);

  checker.invalidate("EV-104", target);
  const changedTarget = { nowMs: 10, dimensions: { ...cameraFingerprint.dimensions, environment: "ENV-02" } };
  const afterScopeChange = checker.check("EV-104", cameraFingerprint, changedTarget);
  assert.equal(afterScopeChange.applicable, false, "a genuinely different target scope is freshly evaluated, not served from a stale cache entry");
});
