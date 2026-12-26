import { compare, type CompareReport } from "../compare.mjs";

// Runs the full and targeted branches of a comparison a fixed number of
// repetitions each under the same snapshot, keeping every raw per-case
// result and elapsed time, then hands the final pair of reports to the
// shared `compare()` helper for the actual judgment — this harness never
// derives a reduction claim on its own, since no benefit claim may survive a
// missed affected case or missing denominator (BR-F060-01), and that rule
// lives in `compare()`, not duplicated here. A demo number is only ever the
// one `compare()` itself returned from these real repetitions; it is never
// promoted from a fixture ratio.
export type Repetition = Readonly<{ elapsedMs: number; report: CompareReport }>;
export type BenchmarkResult = Readonly<{
  ok: boolean;
  issues: readonly string[];
  full: number | undefined;
  selected: number | undefined;
  missed: readonly string[];
  missedFailures: readonly string[];
  different: readonly string[];
  reductionPct: number | null;
  repetitions: number;
  medianElapsedMsFull: number | null;
  medianElapsedMsTargeted: number | null;
  classifierRevision: string;
}>;
export type BenchmarkRequest = Readonly<{
  catalog: readonly string[];
  affected: readonly string[];
  classifierRevision: string;
  repetitions: number;
  runFull: () => Repetition;
  runTargeted: () => Repetition;
}>;

function median(values: readonly number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
}

export class BenchmarkHarness {
  run(request: BenchmarkRequest): BenchmarkResult {
    const fullRepetitions: Repetition[] = [];
    const targetedRepetitions: Repetition[] = [];
    for (let i = 0; i < request.repetitions; i++) {
      fullRepetitions.push(request.runFull());
      targetedRepetitions.push(request.runTargeted());
    }

    const lastFull = fullRepetitions.at(-1);
    const lastTargeted = targetedRepetitions.at(-1);
    const comparison = lastFull && lastTargeted
      ? compare({
          full: lastFull.report,
          targeted: lastTargeted.report,
          affected: [...request.affected],
          catalog: [...request.catalog],
        })
      : { ok: false, issues: ["no_repetitions_run"], reduction: null };

    return {
      ok: comparison.ok,
      issues: comparison.issues,
      full: comparison.full,
      selected: comparison.selected,
      missed: comparison.missed ?? [],
      missedFailures: comparison.missedFailures ?? [],
      different: comparison.different ?? [],
      reductionPct: comparison.ok && comparison.reduction !== null ? comparison.reduction * 100 : null,
      repetitions: request.repetitions,
      medianElapsedMsFull: median(fullRepetitions.map((r) => r.elapsedMs)),
      medianElapsedMsTargeted: median(targetedRepetitions.map((r) => r.elapsedMs)),
      classifierRevision: request.classifierRevision,
    };
  }
}
