import type { Run } from "@physicalguard/contracts";
import { invariant } from "@physicalguard/core";
import { isDemoSubject } from "@physicalguard/machines";
const object = (x: unknown): x is Record<string, unknown> =>
  !!x && typeof x === "object" && !Array.isArray(x);
const short = (x: unknown): x is string => typeof x === "string" && x.length > 0 && x.length <= 128;
const index = (x: unknown): x is number => typeof x === "number" && Number.isSafeInteger(x) && x >= 0;
export function parse(x: unknown): Run {
  invariant(object(x) && x.format === "pg-run/1" && short(x.runId), "BAD_FORMAT");
  const { scope: s, terminal: t } = x;
  invariant(
    object(s) &&
      short(s.machine) &&
      short(s.configuration) &&
      isDemoSubject(s.machine, s.configuration) &&
      short(s.site) &&
      index(s.seed) &&
      ["M-001", "M-002"].includes(String(s.mission)) &&
      short(s.mission) &&
      (s.controlMode === "enforce" || s.controlMode === "observe"),
    "BAD_SCOPE",
  );
  invariant(
    object(t) &&
      index(t.cutoffMs) &&
      t.cutoffMs <= 600000 &&
      (t.state === "complete" || t.state === "stopped"),
    "BAD_CUTOFF",
  );
  for (const kind of ["observations", "events"] as const) {
    const series = x[kind];
    invariant(
      Array.isArray(series) && series.length <= 6001 && (kind !== "observations" || series.length > 0),
      "BAD_SERIES",
    );
    let previous = -1;
    for (const [n, row] of series.entries()) {
      invariant(
        object(row) &&
          row.seq === n &&
          index(row.timeMs) &&
          row.timeMs >= previous &&
          row.timeMs <= t.cutoffMs + 1,
        "BAD_SEQUENCE",
      );
      if (kind === "observations") {
        invariant(
          row.timeMs > previous &&
            Number.isFinite(row.x) &&
            Number.isFinite(row.z) &&
            short(row.zone) &&
            (row.cargo === null || short(row.cargo)) &&
            (row.latch === null || (typeof row.latch === "number" && row.latch >= 0 && row.latch <= 1)),
          "BAD_FRAME",
        );
      } else {
        invariant(
          short(row.type) &&
            ["proposalId", "action", "verdict"].every(
              (key) => row[key] === undefined || short(row[key]),
            ) &&
            (row.enforced === undefined || typeof row.enforced === "boolean"),
          "BAD_EVENT",
        );
      }
      previous = row.timeMs;
    }
  }
  return x as unknown as Run;
}
