import { test } from "node:test";
import assert from "node:assert/strict";
import { fresh } from "../helpers/studio.ts";
import { createAtlas } from "../../apps/bridge/atlas.ts";

test("RS-1 travel requires both coordinated actuation and reachable geometry", async () => {
  const normal = await createAtlas();
  const far = await createAtlas(0.28);
  try {
    const base = normal.run("v1", "deny", false, 1, 1);
    const open = normal.run("v2", "deny", false, 1, 1);
    const blocked = normal.run("v2", "deny", true, 1, 1);
    const unreachable = far.run("v2", "deny", false, 1, 1);
    for (const result of [base, blocked, unreachable]) {
      assert.equal(result.contactSteps, 0);
      assert.ok(result.samples.every((x) => x.bolt === 0));
    }
    assert.equal(unreachable.dispatch, "sent");
    assert.equal(blocked.dispatch, "denied");
    assert.ok(open.contactSteps > 0);
    assert.ok(open.samples.some((x) => x.bolt > 0.063));
    assert.equal(open.samples.length, 151);
  } finally {
    normal.close();
    far.close();
  }
});

test("a missed critical check blocks review even when both lists pass", () => {
  const p = fresh();
  p.S.bound = true;
  for (const mission of ["M-001", "M-002"])
    p.recordRun(p.scopeOf({ mission, cfg: "v2", control: "enforce", env: "ENV-01" }));
  const issue = () => p.issue("v2", p.reviewKey("v2"));
  assert.equal(issue(), null);
  p.S.vopt.weak = true;
  const b = p.runBenchmark();
  p.S.bench = b;
  assert.ok(b.missCrit.includes("SC-09"));
  assert.equal(b.gFull, b.gSel);
  assert.equal(b.ok, false);
  assert.equal(issue(), null);
  p.S.vopt.unknown = true;
  const all = p.runBenchmark();
  p.S.bench = all;
  assert.equal(all.S, 32);
  assert.ok(all.ok);
  assert.equal(p.release().status, "eligible");
  p.S.vopt.unknown = false;
  assert.equal(issue(), null);
  p.S.vopt.omit = true;
  p.S.vopt.weak = false;
  p.S.bench = p.runBenchmark();
  assert.ok(p.S.bench.fails.length > 0);
  assert.equal(issue(), null);
});
test("selected checks execute again and a conflicting result cannot qualify", () => {
  const p = fresh();
  p.S.bound = true;
  const run = p.runScenario;
  let calls = 0;
  p.runScenario = (c: { id: string }, target: string) => {
    const r = run(c, target);
    if (target === "ctrl" && c.id === "SC-09" && ++calls === 2) return { ...r, o: "fail" };
    return r;
  };
  const b = p.runBenchmark();
  assert.equal(calls, 2);
  assert.equal(b.full.results["SC-09"], "pass");
  assert.equal(b.targeted.results["SC-09"], "fail");
  assert.equal(b.ok, false);
});
