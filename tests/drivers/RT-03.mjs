import { DeviationDetector } from "@physicalguard/runtime";

export function run({ offsetCm, active, fresh }) {
  const detector = new DeviationDetector();
  if (active) {
    // Seed a real, already-open episode via a genuine prior exceeding sample,
    // never by setting an internal flag directly.
    detector.observe("atlas", "route-1", 0, 1, 1.51, true);
  }
  const result = detector.observe("atlas", "route-1", 0, active ? 2 : 1, fresh ? offsetCm / 100 : null, fresh);
  return { state: result.state, newFindings: result.newFindings };
}
