export type Stage = "open" | "paused" | "closed";
export type StageProjection = { next: Stage; tasksAdded: number };

// Once closed, a timeline stays closed regardless of what arrives next - this is the
// one rule that makes BR-F046-01 ("a second mission or a replay cannot dismiss the
// original task") true by construction, not by a separate check.
export function stageProjection(stage: Stage, event: string): StageProjection {
  if (stage === "closed") return { next: "closed", tasksAdded: 0 };
  if (stage === "open" && event === "pauseAck") return { next: "paused", tasksAdded: 0 };
  if (stage === "paused" && event === "recovered") return { next: "closed", tasksAdded: 1 };
  return { next: stage, tasksAdded: 0 };
}

interface IncidentState {
  stage: Stage;
  revision: number;
  eventCount: number;
  taskCreated: boolean;
}

export type AppendResult = { accepted: true; next: Stage; tasksAdded: number } | { accepted: false; reason: "stale-revision" };

// Persists an incident projection and at most one unique verification task per
// incident. Keeps every incident's original record untouched when a later mission or
// episode runs, since each is indexed independently by its own incidentId.
export class IncidentTimeline {
  #incidents = new Map<string, IncidentState>();

  #incident(incidentId: string): IncidentState {
    let state = this.#incidents.get(incidentId);
    if (!state) {
      state = { stage: "open", revision: 0, eventCount: 0, taskCreated: false };
      this.#incidents.set(incidentId, state);
    }
    return state;
  }

  // Appends an ordered event and updates stage only under the expected revision - a
  // stale write (from a replay or a second mission racing the same incident) is
  // rejected rather than silently applied out of order.
  append(incidentId: string, kind: string, expectedRevision: number): AppendResult {
    const state = this.#incident(incidentId);
    if (expectedRevision !== state.revision) return { accepted: false, reason: "stale-revision" };

    const projection = stageProjection(state.stage, kind);
    state.stage = projection.next;
    state.revision += 1;
    state.eventCount += 1;

    // One independent route-check task per incident, ever - a replayed "recovered"
    // event after closure (C03) or any later retry never creates a second one.
    let tasksAdded = 0;
    if (projection.tasksAdded > 0 && !state.taskCreated) {
      state.taskCreated = true;
      tasksAdded = 1;
    }
    return { accepted: true, next: state.stage, tasksAdded };
  }

  status(incidentId: string) {
    const state = this.#incidents.get(incidentId);
    if (!state) return null;
    return { stage: state.stage, revision: state.revision, taskCreated: state.taskCreated, eventCount: state.eventCount };
  }
}
