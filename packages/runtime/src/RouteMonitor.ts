import { type Point, segmentOffset } from "./geometry.ts";

export type Measurement =
  | { state: "valid"; offsetM: number; routeRevision: number; sampleSeq: number; segmentIndex: number }
  | { state: "unknown"; offsetM: -1; routeRevision: number; sampleSeq: number; reason: "pose" | "route" };

// Retains route revision, sample sequence, closest segment index and offset in metres;
// drops every cached measurement on a map-frame or route change by simply replacing the
// route - there is nothing cached across revisions to invalidate separately.
export class RouteMonitor {
  #route: Point[] = [];
  #revision = 0;

  setRoute(points: Point[], revision: number) {
    this.#route = points;
    this.#revision = revision;
  }

  get revision() {
    return this.#revision;
  }

  // Zero-length segment or missing pose cannot report a false zero deviation: both
  // return "unknown" with a reason, never offsetM:0.
  measure(pose: Point | null | undefined, sampleSeq: number): Measurement {
    if (!pose || !Number.isFinite(pose.x) || !Number.isFinite(pose.y))
      return { state: "unknown", offsetM: -1, routeRevision: this.#revision, sampleSeq, reason: "pose" };

    let bestDist = Infinity;
    let bestIndex = -1;
    for (let i = 0; i < this.#route.length - 1; i++) {
      const a = this.#route[i];
      const b = this.#route[i + 1];
      if (!a || !b) continue;
      const d = segmentOffset(pose, a, b);
      // Take the minimum finite distance, breaking ties by segment index: a strict
      // "<" keeps the first (lowest-index) segment on an exact tie.
      if (d !== null && Number.isFinite(d) && d < bestDist) {
        bestDist = d;
        bestIndex = i;
      }
    }
    if (bestIndex === -1) return { state: "unknown", offsetM: -1, routeRevision: this.#revision, sampleSeq, reason: "route" };
    return { state: "valid", offsetM: bestDist, routeRevision: this.#revision, sampleSeq, segmentIndex: bestIndex };
  }
}

export { segmentOffset };
export type { Point };
