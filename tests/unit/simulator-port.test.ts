import { test } from "node:test";
import assert from "node:assert/strict";
import { open, SimulatorError, type Simulator } from "@physicalguard/simulation";

// A deterministic double for the engine: no WASM, no worker, just the exact
// fixture trace the conformance scene defines, so lifecycle faults (overlapping
// calls, stale generations, exhausted limits, post-disposal calls) are testable
// without depending on MuJoCo's real timing.
function fixtureEngine(opts: { contactAt?: number; calls?: number[] } = {}): Simulator & { calls: number } {
  let calls = 0;
  return {
    get calls() {
      return calls;
    },
    async run(input) {
      calls++;
      const trace = Array.from({ length: input.ticks + 1 }, (_, i) => ({
        timeMs: i * input.stepMs,
        xM: i * 0.01,
        contact: opts.contactAt != null && i >= opts.contactAt,
      }));
      return { engine: "fixture-1.0", trace };
    },
  };
}

test("open rejects an invalid spec before touching the engine", async () => {
  const engine = fixtureEngine();
  await assert.rejects(
    open({ runId: "r1", scene: "free-slide", seed: 17, stepMs: 20, maxSteps: 101 }, engine),
    (e: unknown) => e instanceof SimulatorError && e.code === "INVALID",
  );
  assert.equal(engine.calls, 0);
});

test("advance ticks forward one frame per call and ends at the recorded limit", async () => {
  const engine = fixtureEngine();
  const s = await open({ runId: "r1", scene: "free-slide", seed: 17, stepMs: 20, maxSteps: 3 }, engine);
  assert.equal((await s.observe()).seq, 0);
  assert.equal((await s.advance({ kind: "coast" })).seq, 1);
  assert.equal((await s.advance({ kind: "coast" })).seq, 2);
  assert.equal((await s.advance({ kind: "coast" })).seq, 3);
  await assert.rejects(
    s.advance({ kind: "coast" }),
    (e: unknown) => e instanceof SimulatorError && e.code === "LIMIT_REACHED",
  );
});

test("an overlapping advance is rejected with BUSY, not queued", async () => {
  const engine = fixtureEngine();
  const s = await open({ runId: "r1", scene: "free-slide", seed: 17, stepMs: 20, maxSteps: 5 }, engine);
  const first = s.advance({ kind: "coast" });
  await assert.rejects(
    s.advance({ kind: "coast" }),
    (e: unknown) => e instanceof SimulatorError && e.code === "BUSY",
  );
  assert.equal((await first).seq, 1);
});

test("a late reply from before a reset never mutates the new generation", async () => {
  const engine = fixtureEngine();
  const s = await open({ runId: "r1", scene: "free-slide", seed: 17, stepMs: 20, maxSteps: 5 }, engine);
  const stale = s.advance({ kind: "coast" });
  const fresh = await s.reset();
  assert.equal(fresh.seq, 0);
  assert.equal(fresh.generation, 2);
  await assert.rejects(stale, (e: unknown) => e instanceof SimulatorError && e.code === "STALE");
  assert.equal((await s.observe()).generation, 2);
  assert.equal((await s.observe()).seq, 0);
});

test("dispose is idempotent and every call after it is rejected with CLOSED", async () => {
  const engine = fixtureEngine();
  const s = await open({ runId: "r1", scene: "free-slide", seed: 17, stepMs: 20, maxSteps: 5 }, engine);
  await s.dispose();
  await s.dispose();
  await assert.rejects(s.observe(), (e: unknown) => e instanceof SimulatorError && e.code === "CLOSED");
  await assert.rejects(s.advance({ kind: "coast" }), (e: unknown) => e instanceof SimulatorError && e.code === "CLOSED");
  await assert.rejects(s.reset(), (e: unknown) => e instanceof SimulatorError && e.code === "CLOSED");
});

test("reset rebuilds from the frozen initial state, independent of how far the run had advanced", async () => {
  const engine = fixtureEngine({ contactAt: 2 });
  const s = await open({ runId: "r1", scene: "stop-contact", seed: 17, stepMs: 20, maxSteps: 4 }, engine);
  await s.advance({ kind: "coast" });
  const hit = await s.advance({ kind: "coast" });
  assert.equal(hit.events[0]?.type, "contact-start");
  const restarted = await s.reset();
  assert.equal(restarted.seq, 0);
  assert.equal(restarted.events.length, 0);
  assert.equal(engine.calls, 2);
});
