export type Point = { x: number; y: number };

// Shortest point-to-segment distance with clamped endpoints: t is clamped to [0,1]
// so a point beyond either end measures to that endpoint, never to the infinite line.
export function segmentOffset(p: Point, a: Point, b: Point): number | null {
  const dx = b.x - a.x,
    dy = b.y - a.y,
    n = dx * dx + dy * dy;
  if (!Number.isFinite(n) || !n || !Number.isFinite(p.x) || !Number.isFinite(p.y)) return null;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / n));
  return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy);
}
