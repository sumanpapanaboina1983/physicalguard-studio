import { test } from "node:test";
import assert from "node:assert/strict";
import { fresh } from "../helpers/studio.ts";

const lane = (over: Record<string, unknown> = {}) => ({
  cfg: "v1",
  mission: "M-001",
  control: "enforce",
  env: "ENV-01",
  seed: 42,
  ...over,
});

test("a seed difference alone is flagged as confounding, not a clean single-variable comparison", () => {
  const p = fresh();
  const vr = p.variable([lane(), lane({ seed: 43 })]);
  assert.equal(vr.n, 1);
  assert.equal(vr.confound, true);
  assert.match(vr.text, /confounding variable/);
});

test("a site/environment difference alone is flagged as confounding", () => {
  const p = fresh();
  const vr = p.variable([lane(), lane({ env: "ENV-02" })]);
  assert.equal(vr.confound, true);
});

test("a version difference alone is the intended comparison, not flagged as confounding", () => {
  const p = fresh();
  const vr = p.variable([lane(), lane({ cfg: "v2" })]);
  assert.equal(vr.n, 1);
  assert.equal(vr.confound, false);
  assert.doesNotMatch(vr.text, /confounding/);
});

test("a genuine latch divergence with matched seed and site is found and pinned to the fixture", () => {
  const p = fresh();
  p.S.lab.lanes = [lane({ cfg: "v2", mission: "M-002", control: "observe" }), lane({ cfg: "v2", mission: "M-002", control: "enforce" })];
  p.S.lab.snaps = p.S.lab.lanes.map((l: unknown) => p.scopeOf(l));
  const split = p.split();
  assert.ok(split);
  assert.equal(split.gate, true);
  const vr = p.variable(p.S.lab.lanes);
  assert.equal(vr.confound, false, "only control differs; not a confounding variable");
});

test("PG.split ignores timing jitter: matched simulated time is compared, not wall-clock drift", () => {
  const p = fresh();
  const a = { scope: { mission: "M-001" }, cut: 10, T: 10 };
  const b = { scope: { mission: "M-001" }, cut: 10, T: 10 };
  // PG.at samples by simulated time t, so two identical traces never split regardless
  // of any timestamp jitter in how they were recorded.
  const atSame = (_r: unknown, _t: number) => ({ x: 1, z: 1, door: 0, carry: null });
  const originalAt = p.at;
  p.at = atSame;
  p.S.lab.lanes = [{}, {}];
  p.laneRec = (i: number) => (i === 0 ? a : b);
  const split = p.split();
  p.at = originalAt;
  assert.equal(split, null);
});
