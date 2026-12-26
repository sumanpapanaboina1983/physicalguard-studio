import { test } from "node:test";
import assert from "node:assert/strict";
import { BenchmarkHarness, type Repetition } from "@physicalguard/experiments";

const CATALOG = ["A", "B", "C", "D"];

function passingReport(ids: readonly string[], gate: "eligible" | "held" = "held") {
  return {
    complete: true,
    snapshot: "SNAP-1",
    gate,
    results: Object.fromEntries(ids.map((id) => [id, "pass" as const])),
  };
}

test("identical comparable runs show matched counts and a 50% reduction when four reference cases are reduced to the two actually affected", () => {
  const harness = new BenchmarkHarness();
  const result = harness.run({
    catalog: CATALOG,
    affected: ["B", "D"],
    classifierRevision: "CLS-1",
    repetitions: 1,
    runFull: (): Repetition => ({ elapsedMs: 100, report: passingReport(CATALOG) }),
    runTargeted: (): Repetition => ({ elapsedMs: 40, report: passingReport(["B", "D"]) }),
  });

  assert.equal(result.ok, true);
  assert.equal(result.full, 4);
  assert.equal(result.selected, 2);
  assert.equal(result.reductionPct, 50, "2 of 4 cases is 50% fewer selected cases on this synthetic input");
  assert.equal(result.missed.length, 0);
});

test("selecting only B while D is also marked affected reports D missing and suppresses the reduction claim, never promoting the fixture ratio to a measured benefit", () => {
  const harness = new BenchmarkHarness();
  const result = harness.run({
    catalog: CATALOG,
    affected: ["B", "D"],
    classifierRevision: "CLS-1",
    repetitions: 1,
    runFull: (): Repetition => ({ elapsedMs: 100, report: passingReport(CATALOG) }),
    runTargeted: (): Repetition => ({ elapsedMs: 40, report: passingReport(["B"]) }),
  });

  assert.equal(result.ok, false);
  assert.deepEqual([...result.missed], ["D"]);
  assert.equal(result.reductionPct, null, "the reduction claim is suppressed, not reported as a smaller positive number");
});

test("forcing a missing affected passing case while both releases are held suppresses the reduction claim despite identical gate status", () => {
  const harness = new BenchmarkHarness();
  const result = harness.run({
    catalog: CATALOG,
    affected: ["B", "D"],
    classifierRevision: "CLS-1",
    repetitions: 1,
    runFull: (): Repetition => ({ elapsedMs: 100, report: passingReport(CATALOG, "held") }),
    runTargeted: (): Repetition => ({ elapsedMs: 40, report: passingReport(["B"], "held") }),
  });

  assert.equal(result.ok, false, "identical held gate status on both sides does not rescue a missed affected case");
  assert.equal(result.reductionPct, null);
});

test("an empty reference shows unavailable (null) rather than a fabricated reduction value", () => {
  const harness = new BenchmarkHarness();
  const result = harness.run({
    catalog: [],
    affected: [],
    classifierRevision: "CLS-1",
    repetitions: 1,
    runFull: (): Repetition => ({ elapsedMs: 10, report: passingReport([]) }),
    runTargeted: (): Repetition => ({ elapsedMs: 5, report: passingReport([]) }),
  });
  assert.equal(result.reductionPct, null);
});

test("persists separate repetitions and elapsed times, reporting the median wall time for each branch independently", () => {
  const harness = new BenchmarkHarness();
  const fullTimes = [100, 120, 90];
  const targetedTimes = [40, 55, 35];
  let i = 0;
  let j = 0;
  const result = harness.run({
    catalog: CATALOG,
    affected: ["B", "D"],
    classifierRevision: "CLS-1",
    repetitions: 3,
    runFull: (): Repetition => ({ elapsedMs: fullTimes[i++]!, report: passingReport(CATALOG) }),
    runTargeted: (): Repetition => ({ elapsedMs: targetedTimes[j++]!, report: passingReport(["B", "D"]) }),
  });

  assert.equal(result.repetitions, 3);
  assert.equal(result.medianElapsedMsFull, 100);
  assert.equal(result.medianElapsedMsTargeted, 40);
  assert.equal(result.ok, true, "never equates the test-count reduction with the measured time saved — both are reported as separate, independent fields");
});
