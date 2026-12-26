export * from "./DependencyGraph.ts";
export * from "./AssumptionEditor.ts";
export * from "./ImpactWalker.ts";
export * from "./ApplicabilityChecker.ts";
export * from "./DispositionIndex.ts";
export * from "./IncrementalResolver.ts";
import type { Run } from "@physicalguard/contracts";
export function traceCoverage(r: Run) {
  const o = r.observations;
  const last = o.at(-1);
  const coverage =
    o[0]?.timeMs === 0 &&
    !!last &&
    Math.abs(last.timeMs - r.terminal.cutoffMs) <= 1 &&
    o.length > 1 &&
    o.every((frame, n) => n === 0 || frame.timeMs - (o[n - 1]?.timeMs ?? 0) <= 101);
  return {
    complete: r.terminal.state === "complete" && coverage,
    observedLatch: o.every((f) => f.latch !== null),
  };
}
export function applies(
  fingerprint: boolean,
  requiredEqual: boolean,
  nowMs: number,
  validUntilMs: number,
) {
  const reason = !fingerprint
    ? "unknown"
    : !requiredEqual
      ? "dependency"
      : nowMs < 0 || nowMs >= validUntilMs
        ? "expired"
        : "clear";
  return { applicable: reason === "clear", reason };
}
