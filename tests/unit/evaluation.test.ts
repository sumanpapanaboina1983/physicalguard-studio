import { test } from "node:test";
import assert from "node:assert/strict";
import { recording } from "../helpers/studio.ts";
import { facts } from "@physicalguard/experiments";
import { assess } from "@physicalguard/authorization";
import { mujoco } from "@physicalguard/adapter-simulation";
import { offlineAdvisor } from "@physicalguard/adapter-ai";
test("observations take precedence over claimed decisions", () => {
  const r = recording("M-002", "enforce");
  assert.equal(assess(r, facts(r)).result, "pass");
  r.observations[0] = { ...r.observations[0]!, cargo: "crate" };
  assert.equal(assess(r, facts(r)).result, "fail");
});
test("review is inconclusive on data gaps", () => {
  const r = recording("M-001", "enforce");
  r.observations.splice(10, 1);
  assert.equal(assess(r, facts(r)).result, "inconclusive");
});
test("local explanation remains explicitly labelled", async () => {
  assert.deepEqual(await offlineAdvisor.explain("Missing frames", "R-104"), {
    source: "template",
    text: "R-104 · Missing frames",
  });
});
test("PG-20 contact timing, repeated traces, position and limits", async () => {
  const run = (scene: "stop-contact" | "free-slide", ticks = 100) =>
    mujoco.run({ scene, ticks, stepMs: 20 });
  const free = await run("free-slide");
  assert.ok(free.trace.every((f) => Math.abs(f.xM - f.timeMs / 2000) < 0.001 && !f.contact));
  const a = await run("stop-contact");
  assert.deepEqual(a, await run("stop-contact"));
  assert.ok(Math.abs(a.trace.find((f) => f.contact)!.timeMs - 1000) <= 40);
  assert.ok(Math.abs(a.trace.at(-1)!.xM - 0.5) < 0.01);
  await assert.rejects(run("free-slide", 501), RangeError);
});
test("execution before a decision cannot substantiate an allowed delivery", () => {
  const r = recording("M-001", "enforce");
  const d = r.events[1]!,
    e = r.events[2]!;
  r.events[1] = { ...e, seq: 1, timeMs: d.timeMs };
  r.events[2] = { ...d, seq: 2, timeMs: e.timeMs };
  assert.equal(assess(r, facts(r)).result, "inconclusive");
});
