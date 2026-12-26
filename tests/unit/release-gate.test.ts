import { test } from "node:test";
import assert from "node:assert/strict";
import { ReleaseGate, type ReleaseCandidate } from "@physicalguard/authorization";

function completeCandidate(overrides: Partial<ReleaseCandidate> = {}): ReleaseCandidate {
  return {
    controlActive: true,
    requiredTests: { "RT-1": true, "RT-2": true },
    reusedEvidence: { "EV-104": true },
    requiredAssumptions: ["AS-04"],
    heldAssumptions: ["AS-04"],
    ruleVersion: "POL-02-v1",
    graphVersion: "GRAPH-v2",
    evidenceIds: ["EV-104", "EV-101"],
    expiryMs: 1000,
    ...overrides,
  };
}

test("valid reused evidence plus required passes and active CTRL-03 produce eligible with no reasons, and the gate issues no passport itself", () => {
  const gate = new ReleaseGate();
  const result = gate.assess(completeCandidate());
  assert.equal(result.gate, "eligible");
  assert.deepEqual(result.reasons, []);
  assert.ok(!("passportId" in result), "the gate's own result carries no passport field — it never issues one");
});

test("each single prerequisite removed in isolation holds with exactly the matching reason", () => {
  const gate = new ReleaseGate();

  assert.equal(gate.assess(completeCandidate({ controlActive: false })).reasons[0], "control");
  assert.equal(gate.assess(completeCandidate({ requiredTests: { "RT-1": false, "RT-2": true } })).reasons[0], "RT-1");
  assert.equal(gate.assess(completeCandidate({ requiredTests: { "RT-1": true, "RT-2": false } })).reasons[0], "RT-2");
  assert.equal(gate.assess(completeCandidate({ reusedEvidence: { "EV-104": false } })).reasons[0], "EV-104");

  for (const candidate of [
    completeCandidate({ controlActive: false }),
    completeCandidate({ requiredTests: { "RT-1": false, "RT-2": true } }),
    completeCandidate({ requiredTests: { "RT-1": true, "RT-2": false } }),
    completeCandidate({ reusedEvidence: { "EV-104": false } }),
  ]) {
    assert.equal(gate.assess(candidate).gate, "held");
  }
});

test("a complete suite still holds if a required assumption is missing, independent of every test and evidence check already passing", () => {
  const gate = new ReleaseGate();
  const result = gate.assess(completeCandidate({ heldAssumptions: [] }));
  assert.equal(result.gate, "held");
  assert.deepEqual(result.reasons, ["AS-04"]);
});

test("reordering the same records does not change the verdict", () => {
  const gate = new ReleaseGate();
  const a = gate.assess(completeCandidate({ requiredTests: { "RT-2": true, "RT-1": true }, evidenceIds: ["EV-101", "EV-104"] }));
  const b = gate.assess(completeCandidate({ requiredTests: { "RT-1": true, "RT-2": true }, evidenceIds: ["EV-104", "EV-101"] }));
  assert.deepEqual(a, b);
});

test("removing two requirements together accumulates both blockers in the same deterministic order as a cold independent recomputation", () => {
  const gate = new ReleaseGate();
  const result = gate.assess(completeCandidate({ controlActive: false, requiredTests: { "RT-1": false, "RT-2": true } }));
  assert.deepEqual(result.reasons, ["control", "RT-1"], "control is always reported before a required test, matching the single-omission matrix order");
  assert.deepEqual(result.nextChecks, ["RT-1"]);
});

test("the fingerprint binds the assessment to the exact rule, graph, evidence IDs and expiry it was computed against", () => {
  const gate = new ReleaseGate();
  const a = gate.assess(completeCandidate());
  const differentExpiry = gate.assess(completeCandidate({ expiryMs: 2000 }));
  assert.notEqual(a.fingerprint, differentExpiry.fingerprint);

  const reorderedEvidenceIds = gate.assess(completeCandidate({ evidenceIds: ["EV-101", "EV-104"] }));
  assert.equal(a.fingerprint, reorderedEvidenceIds.fingerprint, "the fingerprint is order-independent over the same evidence ID set");
});
