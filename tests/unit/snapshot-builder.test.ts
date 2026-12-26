import { test } from "node:test";
import assert from "node:assert/strict";
import { SnapshotBuilder, type EnvironmentPlan } from "@physicalguard/simulation";

const warehouseA = (): EnvironmentPlan => ({
  site: "A",
  target: { x: 10, z: 10 },
  boundary: { widthM: 5, depthM: 5 },
  seed: 1,
  assetClass: "standard",
});

test("editing Warehouse A to B creates a new identifier while the original plan remains retrievable", () => {
  const builder = new SnapshotBuilder();
  const original = builder.seed("W1", warehouseA());
  const edited: EnvironmentPlan = { ...warehouseA(), site: "B" };
  const result = builder.save("W1", edited, "req-1");
  assert.equal(result.outcome, "saved");
  if (result.outcome !== "saved") return;
  assert.notEqual(result.snapshot.id, original.id);
  const reloadedOriginal = builder.get(original.id);
  assert.deepEqual(reloadedOriginal?.plan, warehouseA(), "A's own plan is untouched by the edit");
});

test("the first attempt under a request key flags width with no new snapshot; correcting the width and saving again under the same key produces exactly one new ID", () => {
  const builder = new SnapshotBuilder();
  const original = builder.seed("W1", warehouseA());

  const invalidAttempt = builder.save("W1", { ...warehouseA(), site: "B", boundary: { widthM: -1, depthM: 5 } }, "req-1");
  assert.equal(invalidAttempt.outcome, "rejected");
  if (invalidAttempt.outcome === "rejected") assert.equal(invalidAttempt.reason, "width");
  assert.equal(builder.baseline("W1")?.id, original.id, "a rejected attempt never moves the baseline");

  const corrected = builder.save("W1", { ...warehouseA(), site: "B" }, "req-1");
  assert.equal(corrected.outcome, "saved");
  if (corrected.outcome !== "saved") return;
  assert.notEqual(corrected.snapshot.id, original.id);

  const reloadedOriginal = builder.get(original.id);
  assert.deepEqual(reloadedOriginal?.plan.boundary, { widthM: 5, depthM: 5 }, "A's geometry never changed");
});

test("editing only the site and reopening both snapshots keeps the earlier snapshot's coordinates and digest unchanged", () => {
  const builder = new SnapshotBuilder();
  const original = builder.seed("W1", warehouseA());
  const beforeDigest = JSON.stringify(original.plan);

  const result = builder.save("W1", { ...warehouseA(), site: "B" }, "req-site-only");
  assert.equal(result.outcome, "saved");
  if (result.outcome !== "saved") return;
  assert.deepEqual(result.diff, { site: true, target: false, boundary: false, seed: false });

  const reloadedOriginal = builder.get(original.id);
  assert.equal(JSON.stringify(reloadedOriginal?.plan), beforeDigest, "the earlier snapshot's digest is unchanged");
  assert.deepEqual(reloadedOriginal?.plan.target, { x: 10, z: 10 });
});

test("an identical retry under the same key replays the committed snapshot; a genuinely different request under that key conflicts", () => {
  const builder = new SnapshotBuilder();
  builder.seed("W1", warehouseA());
  const edited: EnvironmentPlan = { ...warehouseA(), site: "B" };

  const first = builder.save("W1", edited, "req-1");
  assert.equal(first.outcome, "saved");
  if (first.outcome !== "saved") return;

  const retry = builder.save("W1", edited, "req-1");
  assert.equal(retry.outcome, "replay");
  if (retry.outcome === "replay") assert.equal(retry.snapshot.id, first.snapshot.id);

  const different: EnvironmentPlan = { ...warehouseA(), site: "C" };
  const conflict = builder.save("W1", different, "req-1");
  assert.equal(conflict.outcome, "conflict");
});

test("an off-map target or an unknown asset class each prevent save and name the offending field", () => {
  const builder = new SnapshotBuilder();
  builder.seed("W1", warehouseA());

  const offMap = builder.save("W1", { ...warehouseA(), target: { x: 999, z: 10 } }, "req-bounds");
  assert.equal(offMap.outcome, "rejected");
  if (offMap.outcome === "rejected") assert.equal(offMap.reason, "bounds");

  const unknownAsset = builder.save("W1", { ...warehouseA(), assetClass: "mystery" }, "req-asset");
  assert.equal(unknownAsset.outcome, "rejected");
  if (unknownAsset.outcome === "rejected") assert.equal(unknownAsset.reason, "asset");
});
