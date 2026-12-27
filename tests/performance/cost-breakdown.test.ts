import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { start } from "../helpers/http.ts";
import { reserve, reconcile } from "../../infrastructure/aws/budget.mjs";
import { performanceCostGate } from "../../packages/core/decision-probes.mjs";

// Nearest-rank percentile over already-sorted, warmup-excluded samples.
function nearestRank(sorted: number[], p: number) {
  return sorted[Math.ceil((p / 100) * sorted.length) - 1]!;
}

test("a fixed route's repeated bounded workload produces raw measurements, a distribution and a dated service breakdown", async (t) => {
  const { url, call, close } = await start();
  t.after(close);

  const WARMUPS = 5;
  const MEASURED = 30;
  const raw: { attempt: number; elapsedMs: number; ok: boolean }[] = [];

  for (let i = 0; i < WARMUPS; i++) await call("health", "GET"); // cold-start warmups, discarded
  const healthUrl = `${url}/api/v1/health`;
  for (let i = 0; i < MEASURED; i++) {
    const t0 = performance.now();
    const res = await fetch(healthUrl);
    raw.push({ attempt: i + 1, elapsedMs: performance.now() - t0, ok: res.status === 200 });
  }

  const failed = raw.filter((r) => !r.ok);
  const succeeded = raw.filter((r) => r.ok).map((r) => r.elapsedMs).sort((a, b) => a - b);
  assert.equal(failed.length, 0, "the fixed health route must not fail during a bounded local run");
  assert.equal(succeeded.length, MEASURED);

  const p50 = nearestRank(succeeded, 50);
  const p95 = nearestRank(succeeded, 95);
  // Nearest-rank sanity on a known series: samples numbered 1..30 ms must
  // yield exactly 29ms at p95 per this feature's own walkthrough.
  assert.equal(nearestRank(Array.from({ length: 30 }, (_, i) => i + 1), 95), 29);

  // Real local resource accounting (worker/unit reservation), kept in its
  // own column from any billed provider usage - never conflated with it.
  const dir = new URL("../../evidence/feature-verification/3.0.0/PG-17.3/", import.meta.url);
  await mkdir(dir, { recursive: true });
  const journalFile = new URL("budget-journal.json", dir).pathname;
  const lockDir = new URL("budget-lock", dir).pathname;
  const localResource = reserve({
    journalFile,
    lockDir,
    known: true,
    limit: MEASURED,
    units: MEASURED,
    key: "perf-run",
    digest: "perf-run-digest",
  });
  assert.equal(localResource.decision, "reserve");
  reconcile({ journalFile, lockDir, key: "perf-run", settledUnits: MEASURED });

  // No real billing export exists in this local run: cost stays explicitly
  // unknown, never silently reported as zero (BR-F078-01).
  const billingAvailable = false;
  const gate = performanceCostGate({ samples: succeeded.length, billing: billingAvailable, workerLeaks: 0 });
  assert.deepEqual(gate, { status: "partial", costKnown: false });

  const manifest = {
    commit: process.env.GIT_COMMIT ?? "unknown",
    node: process.version,
    platform: process.platform,
    route: "/api/v1/health",
    warmups: WARMUPS,
    measured: MEASURED,
  };
  const report = {
    manifest,
    raw,
    distribution: { count: succeeded.length, p50Ms: p50, p95Ms: p95, failed: failed.length },
    billedUsage: billingAvailable ? { costKnown: true } : { costKnown: false, reason: "no billing export in this run" },
    localResourceEstimate: { reservedUnits: MEASURED, decision: localResource.decision },
    status: gate.status,
  };
  await writeFile(new URL("performance-report.json", dir), JSON.stringify(report, null, 2));

  assert.ok(p50 > 0 && p95 >= p50, "p95 is never smaller than p50 on the same distribution");
});
