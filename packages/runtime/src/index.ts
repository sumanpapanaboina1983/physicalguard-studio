export * from "./TelemetryReducer.ts";
export * from "./RouteMonitor.ts";
export function anomaly(offsetM: number | null, active: boolean) {
  if (offsetM === null || !Number.isFinite(offsetM) || offsetM < 0)
    return { state: "unknown", newFindings: 0 };
  const high = offsetM > 1.5;
  return { state: active || high ? "open" : "normal", newFindings: Number(high && !active) };
}
