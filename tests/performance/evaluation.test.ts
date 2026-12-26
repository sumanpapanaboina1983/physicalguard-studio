import assert from "node:assert/strict";
import { test } from "node:test";
import { recording } from "../helpers/studio.ts";
import { facts } from "@physicalguard/experiments";
import { assess } from "@physicalguard/authorization";
import { parse } from "../../apps/api/src/parse.ts";
test("report local evaluation distribution, exclude network and persistence", () => {
  const r = recording("M-002", "enforce");
  const times = [];
  for (let i = 0; i < 220; i++) {
    const start = performance.now();
    assert.equal(assess(parse(r), facts(r)).result, "pass");
    if (i >= 20) times.push(performance.now() - start);
  }
  times.sort((a, b) => a - b);
  console.info({
    n: times.length,
    frames: r.observations.length,
    p50ms: times[99],
    p95ms: times[189],
    node: process.version,
  });
  if (process.env.PG_EVAL_P95_MS) assert.ok(times[189]! <= Number(process.env.PG_EVAL_P95_MS));
});
