export * from "./TelemetryReducer.ts";
type Point = { x: number; y: number };
export function segmentOffset(p: Point, a: Point, b: Point) {
  const dx = b.x - a.x,
    dy = b.y - a.y,
    n = dx * dx + dy * dy;
  if (!Number.isFinite(n) || !n || !Number.isFinite(p.x) || !Number.isFinite(p.y)) return null;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / n));
  return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy);
}
export function anomaly(offsetM: number | null, active: boolean) {
  if (offsetM === null || !Number.isFinite(offsetM) || offsetM < 0)
    return { state: "unknown", newFindings: 0 };
  const high = offsetM > 1.5;
  return { state: active || high ? "open" : "normal", newFindings: Number(high && !active) };
}
