import { test } from "node:test";
import assert from "node:assert/strict";
import { ScenarioCatalog, type ScenarioContent } from "@physicalguard/experiments";

const controlledAccessV1: ScenarioContent = {
  kind: "governance",
  category: "controlled-access",
  assumptionIds: ["AS-04"],
  claims: ["CLAIM-ACCESS-01"],
  predicates: ["deny-restricted-proposal"],
};
const controlledAccessV2: ScenarioContent = {
  kind: "governance",
  category: "controlled-access",
  assumptionIds: ["AS-04"],
  claims: ["CLAIM-ACCESS-01", "CLAIM-ACCESS-02"],
  predicates: ["deny-restricted-proposal", "log-attempt"],
};
const contradiction: ScenarioContent = {
  kind: "behavior",
  category: "contradiction",
  assumptionIds: ["AS-04"],
  claims: ["CLAIM-CONTRA-01"],
  predicates: ["manipulation-controller-disagrees-with-camera"],
};

test("publishing two versions of a controlled-access scenario keeps the older pinned query stable, and rejects adding it a second time", () => {
  const catalog = new ScenarioCatalog();
  assert.deepEqual(catalog.publish("SC-CTRL-ACCESS", 1, controlledAccessV1), { activated: true, reason: "clear" });
  assert.deepEqual(catalog.publish("SC-CTRL-ACCESS", 2, controlledAccessV2), { activated: true, reason: "clear" });

  const pinnedOlder = catalog.query("SC-CTRL-ACCESS", 1);
  assert.deepEqual(pinnedOlder?.content, controlledAccessV1, "the historical query remains stable");

  const duplicateAttempt = catalog.publish("SC-CTRL-ACCESS", 1, controlledAccessV1);
  assert.deepEqual(duplicateAttempt, { activated: false, reason: "duplicate" });

  const stillStableAfterRejectedDuplicate = catalog.query("SC-CTRL-ACCESS", 1);
  assert.deepEqual(stillStableAfterRejectedDuplicate?.content, controlledAccessV1, "the prior expected outcome did not change after the rejected duplicate attempt");

  const active = catalog.query("SC-CTRL-ACCESS");
  assert.equal(active?.revision, 2, "the current catalog lists the intended active version");
});

test("search AS-04 retrieves its controlled-access and contradiction cases with their active test versions", () => {
  const catalog = new ScenarioCatalog();
  catalog.publish("SC-CTRL-ACCESS", 1, controlledAccessV1);
  catalog.publish("SC-CTRL-ACCESS", 2, controlledAccessV2);
  catalog.publish("SC-CONTRADICTION", 1, contradiction);
  catalog.publish("SC-UNRELATED", 1, { ...controlledAccessV1, assumptionIds: ["AS-01"] });

  const results = catalog.searchByAssumption("AS-04");
  const ids = results.map((r) => `${r.scenarioId}@${r.revision}`).sort();
  assert.deepEqual(ids, ["SC-CONTRADICTION@1", "SC-CTRL-ACCESS@2"], "retrieves only the active revision of each AS-04 scenario, including both categories");
});

test("a scenario missing a required claim or predicate link is rejected and the active catalog is unaffected", () => {
  const catalog = new ScenarioCatalog();
  catalog.publish("SC-CTRL-ACCESS", 1, controlledAccessV1);

  const noClaim = catalog.publish("SC-NEW", 1, { ...contradiction, claims: [] });
  assert.deepEqual(noClaim, { activated: false, reason: "noClaim" });
  assert.equal(catalog.query("SC-NEW"), null);

  const noPredicate = catalog.publish("SC-NEW", 1, { ...contradiction, predicates: [] });
  assert.deepEqual(noPredicate, { activated: false, reason: "noPredicate" });
  assert.equal(catalog.query("SC-NEW"), null);

  assert.equal(catalog.activeCatalog().length, 1, "the unsupported duplicate and missing-claim attempts never touched the existing active catalog");
});
