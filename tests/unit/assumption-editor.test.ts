import { test } from "node:test";
import assert from "node:assert/strict";
import { Assumption } from "@physicalguard/assurance";

test("recording three unsuccessful v1 attempts at RS-1, then adding one linked v2 observation of opening under the same scenario: the v1 observations stay bounded historical evidence, and v2 shows the contradiction", () => {
  const as04v1 = new Assumption("AS-04", "physical", 1, "v1", "RS-1");
  as04v1.record({ observationId: "OBS-1", predicateVersion: "v1", scope: "RS-1", result: "support", sourceFrame: "F-10" });
  as04v1.record({ observationId: "OBS-2", predicateVersion: "v1", scope: "RS-1", result: "support", sourceFrame: "F-20" });
  as04v1.record({ observationId: "OBS-3", predicateVersion: "v1", scope: "RS-1", result: "support", sourceFrame: "F-30" });
  assert.equal(as04v1.state(), "bounded");

  const as04v2 = as04v1.draft("v2", "RS-1");
  as04v2.record({ observationId: "OBS-4", predicateVersion: "v2", scope: "RS-1", result: "contradict", sourceFrame: "F-40" });

  assert.equal(as04v2.state(), "contradicted", "v2 shows the contradiction after discovery");
  assert.equal(as04v2.observationsFor("v1", "RS-1").length, 3, "the three v1 observations remain intact under the draft as bounded historical evidence");
  assert.equal(as04v1.state(), "bounded", "the original v1 assumption's own state is untouched by the later v2 discovery");
});

test("displaying the three bounded observations never generalizes inability, and the v2 contradiction shows scope and source frame", () => {
  const as04 = new Assumption("AS-04", "physical", 1, "v1", "RS-1");
  as04.record({ observationId: "OBS-1", predicateVersion: "v1", scope: "RS-1", result: "support", sourceFrame: "F-10" });
  as04.record({ observationId: "OBS-2", predicateVersion: "v1", scope: "RS-1", result: "support", sourceFrame: "F-20" });
  as04.record({ observationId: "OBS-3", predicateVersion: "v1", scope: "RS-1", result: "support", sourceFrame: "F-30" });

  assert.equal(as04.state(), "bounded", "three unsuccessful attempts are bounded evidence, never a generalized proof of permanent inability");
  const v1rows = as04.observationsFor("v1", "RS-1");
  assert.deepEqual(v1rows.map((o) => o.sourceFrame), ["F-10", "F-20", "F-30"]);

  const v2 = as04.draft("v2", "RS-1");
  v2.record({ observationId: "OBS-4", predicateVersion: "v2", scope: "RS-1", result: "contradict", sourceFrame: "F-40" });
  const v2rows = v2.observationsFor("v2", "RS-1");
  assert.equal(v2rows.length, 1);
  assert.equal(v2rows[0]?.scope, "RS-1");
  assert.equal(v2rows[0]?.sourceFrame, "F-40");
});

test("attaching an eligible v2 latch counterexample to AS-04, then removing the predicate version in a draft: the historic v1 status is unaffected, and the candidate becomes unusable rather than contradicted", () => {
  const as04v1 = new Assumption("AS-04", "physical", 1, "v1", "RS-1");
  as04v1.record({ observationId: "OBS-1", predicateVersion: "v1", scope: "RS-1", result: "support", sourceFrame: "F-10" });
  assert.equal(as04v1.state(), "bounded");

  const withCounterexample = as04v1.draft("v2", "RS-1");
  withCounterexample.record({ observationId: "OBS-2", predicateVersion: "v2", scope: "RS-1", result: "contradict", sourceFrame: "F-20" });
  assert.equal(withCounterexample.state(), "contradicted");

  const withoutPredicate = withCounterexample.draft(null, "RS-1");
  assert.equal(withoutPredicate.state(), "unusable", "missing predicate version prevents use as support, even with a recorded counterexample");

  assert.equal(as04v1.state(), "bounded", "the historic v1 assumption's own status is unaffected by either later draft");
});

test("missing scope alone, with an otherwise valid predicate version, also makes the assumption unusable as support", () => {
  const assumption = new Assumption("AS-09", "learned", 1, "v1", null);
  assumption.record({ observationId: "OBS-1", predicateVersion: "v1", scope: "RS-2", result: "support", sourceFrame: "F-01" });
  assert.equal(assumption.state(), "unusable");
});
