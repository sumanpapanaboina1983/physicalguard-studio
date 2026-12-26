import { test } from "node:test";
import assert from "node:assert/strict";
import { WorkerBudget } from "@physicalguard/simulation";

test("a request over the limit queues; peak active never exceeds the pool size", () => {
  const pool = new WorkerBudget(2);
  const a = pool.request("ws", "A", 1000, 10);
  const b = pool.request("ws", "B", 1000, 10);
  const c = pool.request("ws", "C", 1000, 10);
  assert.ok(a && b);
  assert.equal(c, null, "C must queue, not acquire a third slot");
  assert.equal(pool.activeCount, 2);
  assert.equal(pool.queuedCount, 1);
  assert.equal(pool.peakActive, 2);
});

test("killing B admits C exactly once, A's own lease is untouched, and a duplicate callback changes nothing", () => {
  const pool = new WorkerBudget(2);
  const a = pool.request("ws", "A", 1000, 10)!;
  const b = pool.request("ws", "B", 1000, 10)!;
  pool.request("ws", "C", 1000, 10);

  const first = pool.terminate(b, "crash");
  assert.equal(first.outcome, "released");
  assert.ok(first.admitted, "C must be admitted from the queue");
  assert.equal(pool.outcomeOf("B"), "incomplete", "a crashed run is marked incomplete, never complete");
  assert.equal(pool.activeCount, 2, "A and the newly admitted C");
  assert.equal(pool.queuedCount, 0);
  assert.equal(pool.peakActive, 2, "peak active never exceeds the pool size, even across admissions");
  assert.deepEqual(pool.leaseFor("A"), { id: a, workspace: "ws", run: "A", deadline: 1000, byteLimit: 10 });

  // B's final callback, delivered a second time.
  const second = pool.terminate(b, "crash");
  assert.equal(second.outcome, "duplicate");
  assert.equal(second.admitted, null, "nothing is admitted twice for the same departed lease");
  assert.equal(pool.activeCount, 2, "the duplicate callback never double-decrements the active count");

  pool.terminate(a, "complete");
  pool.terminate(first.admitted!, "complete");
  assert.equal(pool.activeCount, 0, "terminating all work returns the lease count to zero");
});

test("a crash and a timeout for the same holder both land once: the waiting job starts only once", () => {
  const pool = new WorkerBudget(2);
  const a = pool.request("ws", "A", 1000, 10)!;
  pool.request("ws", "B", 1000, 10);
  pool.request("ws", "C", 1000, 10);
  assert.equal(pool.queuedCount, 1, "only C is waiting; B still holds the second slot");

  const crash = pool.terminate(a, "crash");
  assert.equal(crash.outcome, "released");
  const admittedOnCrash = crash.admitted;
  assert.ok(admittedOnCrash, "the waiting job (B) starts once A's slot frees");

  const timeout = pool.terminate(a, "timeout");
  assert.equal(timeout.outcome, "duplicate", "the same holder cannot also time out after it already crashed");
  assert.equal(timeout.admitted, null, "nothing starts a second time for the same already-departed holder");
  assert.equal(pool.activeCount, 2, "B (admitted once) and C, never a third");
});

test("reset cancels every outstanding lease and queued request at once", () => {
  const pool = new WorkerBudget(2);
  pool.request("ws", "A", 1000, 10);
  pool.request("ws", "B", 1000, 10);
  pool.request("ws", "C", 1000, 10);
  pool.reset();
  assert.equal(pool.activeCount, 0);
  assert.equal(pool.queuedCount, 0);
});

test("a request that would exceed the total byte budget is refused outright, not queued", () => {
  const pool = new WorkerBudget(2, 15);
  pool.request("ws", "A", 1000, 10);
  assert.throws(() => pool.request("ws", "B", 1000, 10), RangeError);
  assert.equal(pool.activeCount, 1);
  assert.equal(pool.queuedCount, 0);
});

test("reconcile closes a lease whose worker is no longer alive, as a crash", () => {
  const pool = new WorkerBudget(2);
  const a = pool.request("ws", "A", 1000, 10)!;
  pool.request("ws", "B", 1000, 10);
  const leaked = pool.reconcile(new Set());
  assert.deepEqual(leaked.sort(), [a, "2"].sort());
  assert.equal(pool.outcomeOf("A"), "incomplete");
  assert.equal(pool.activeCount, 0);
});
