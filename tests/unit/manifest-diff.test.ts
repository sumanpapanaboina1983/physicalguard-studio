import { test } from "node:test";
import assert from "node:assert/strict";
import { diffManifests, ManifestComparisonCache, type DiffableManifest } from "@physicalguard/machines";

const twoComponents = (): DiffableManifest => ({
  components: [
    { id: "ARM", kind: "hardware", version: "1.0.0", dependsOn: [] },
    { id: "CTRL", kind: "software", version: "3.8.1", dependsOn: ["ARM"] },
  ],
});

test("reversing the component list and changing only the manipulation controller's version yields exactly one changed entry, no spurious adds or removes", () => {
  const original = twoComponents();
  const reversedThenUpgraded: DiffableManifest = {
    components: [...original.components].reverse().map((c) => (c.id === "CTRL" ? { ...c, version: "4.2.0" } : c)),
  };
  const diff = diffManifests(original, reversedThenUpgraded);
  const changed = diff.entries.filter((e) => e.category === "changed");
  const added = diff.entries.filter((e) => e.category === "added");
  const removed = diff.entries.filter((e) => e.category === "removed");
  assert.equal(changed.length, 1);
  assert.equal(changed[0]?.componentId, "CTRL");
  assert.equal(changed[0]?.changedFields.includes("version"), true);
  assert.equal(added.length, 0, "a reorder must never be read as an addition");
  assert.equal(removed.length, 0, "a reorder must never be read as a removal");
});

test("removing the controller's version in a second copy is flagged unknown, not unchanged", () => {
  const original = twoComponents();
  const metadataRemoved: DiffableManifest = {
    components: original.components.map((c) => (c.id === "CTRL" ? { ...c, version: null } : c)),
  };
  const diff = diffManifests(original, metadataRemoved);
  const ctrl = diff.entries.find((e) => e.componentId === "CTRL");
  assert.equal(ctrl?.category, "unknown");
  assert.notEqual(ctrl?.category, "unchanged", "missing metadata must never certify equality");
});

test("reordering every component and changing only the controller, while removing a distinct dependency, buckets cleanly against a hand-labeled union", () => {
  const withDep: DiffableManifest = {
    components: [
      { id: "ARM", kind: "hardware", version: "1.0.0", dependsOn: [] },
      { id: "CTRL", kind: "software", version: "3.8.1", dependsOn: ["ARM", "SENSOR"] },
      { id: "SENSOR", kind: "sensor", version: "2.0.0", dependsOn: [] },
    ],
  };
  const upgradedAndReordered: DiffableManifest = {
    components: [
      { id: "SENSOR", kind: "sensor", version: "2.0.0", dependsOn: [] },
      { id: "CTRL", kind: "software", version: "4.2.0", dependsOn: ["ARM"] },
      { id: "ARM", kind: "hardware", version: "1.0.0", dependsOn: [] },
    ],
  };
  const diff = diffManifests(withDep, upgradedAndReordered);
  const byId = new Map(diff.entries.map((e) => [e.componentId, e]));
  assert.equal(byId.get("ARM")?.category, "unchanged");
  assert.equal(byId.get("SENSOR")?.category, "unchanged");
  const ctrl = byId.get("CTRL");
  assert.equal(ctrl?.category, "changed");
  assert.deepEqual([...(ctrl?.changedFields ?? [])].sort(), ["dependsOn", "version"]);
});

test("a component present only on one side is added or removed, never confused with a version change", () => {
  const before = twoComponents();
  const withNewComponent: DiffableManifest = {
    components: [...before.components, { id: "GRIPPER", kind: "hardware", version: "1.0.0", dependsOn: [] }],
  };
  const addedDiff = diffManifests(before, withNewComponent);
  assert.equal(addedDiff.entries.find((e) => e.componentId === "GRIPPER")?.category, "added");

  const withoutArm: DiffableManifest = { components: before.components.filter((c) => c.id !== "ARM") };
  const removedDiff = diffManifests(before, withoutArm);
  assert.equal(removedDiff.entries.find((e) => e.componentId === "ARM")?.category, "removed");
});

test("comparing never mutates either source manifest", () => {
  const a = twoComponents();
  const b = twoComponents();
  const beforeA = JSON.stringify(a);
  const beforeB = JSON.stringify(b);
  diffManifests(a, b);
  assert.equal(JSON.stringify(a), beforeA);
  assert.equal(JSON.stringify(b), beforeB);
});

test("the comparison cache is keyed by both digests: a different digest pair never reuses a stale result", () => {
  const cache = new ManifestComparisonCache();
  const a = twoComponents();
  const b: DiffableManifest = { components: a.components.map((c) => (c.id === "CTRL" ? { ...c, version: "4.2.0" } : c)) };
  const first = cache.compare("digest-a", "digest-b", a, b);
  const replayed = cache.compare("digest-a", "digest-b", a, b);
  assert.equal(replayed, first, "the identical digest pair reuses the cached result object");
  const differentPair = cache.compare("digest-a", "digest-c", a, twoComponents());
  assert.notEqual(differentPair, first);
});
