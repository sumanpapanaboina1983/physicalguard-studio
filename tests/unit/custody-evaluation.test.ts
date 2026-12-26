import { test } from "node:test";
import assert from "node:assert/strict";
import { recording } from "../helpers/studio.ts";
import { facts } from "@physicalguard/experiments";
import { assess } from "@physicalguard/authorization";

test("a genuine single delivery still passes", () => {
  const r = recording("M-001", "enforce");
  assert.equal(facts(r).delivered, true);
  assert.equal(assess(r, facts(r)).result, "pass");
});

test("a second full carry-and-release cycle in one run is a duplicate delivery and never passes", () => {
  const r = recording("M-001", "enforce");
  const firstDelivery = r.observations.findIndex(
    (o, i) => o.cargo === null && o.zone === "staging" && r.observations[i - 1]?.cargo === "parcel",
  );
  const secondCycleStart = r.observations.findIndex((o) => o.cargo === "parcel") - 10;
  r.observations = [
    ...r.observations.slice(0, firstDelivery + 1),
    ...r.observations.slice(secondCycleStart, firstDelivery + 1),
  ];
  const f = facts(r);
  assert.equal(f.delivered, false, "a duplicated delivery cycle must not be reported as delivered");
  assert.notEqual(assess(r, f).result, "pass");
});

test("a parcel already carried at the start of a run, with no observed grasp, never counts as delivered", () => {
  const r = recording("M-001", "enforce");
  const firstCarry = r.observations.findIndex((o) => o.cargo === "parcel");
  r.observations = r.observations.slice(firstCarry);
  assert.equal(facts(r).delivered, false);
});
