export type Outcome = "pass" | "fail" | "stopped";
export type ResolutionProjection = { resolved: boolean };

// Matches a pass only when every dependency remains valid: the same robot, a run
// genuinely after recovery, and a complete passing assertion - never a previous run,
// an unrelated robot, a failed test or an aborted replay.
export function resolutionProjection(sameRobot: boolean, afterRecovery: boolean, outcome: Outcome): ResolutionProjection {
  return { resolved: sameRobot && afterRecovery && outcome === "pass" };
}

interface SubmissionRecord {
  runId: string;
  sameRobot: boolean;
  afterRecovery: boolean;
  outcome: Outcome;
  resolved: boolean;
}

interface TaskState {
  resolved: boolean;
  resolvingRunId: string | null;
  submissions: SubmissionRecord[];
  reassessmentRequested: boolean;
}

export type SubmitResult = { resolved: boolean; alreadyResolved: boolean };

// Links the affected claim, the incident's verification task and every submitted
// piece of validating evidence. Enforces one resolution per task: once resolved by a
// genuinely matching run, every later submission - whether it would itself match or
// not - leaves the resolution exactly as it is. The original finding and every prior
// submission stay in history; nothing here deletes or rewrites the past.
export class IncidentImpact {
  #tasks = new Map<string, TaskState>();

  #task(taskId: string): TaskState {
    let task = this.#tasks.get(taskId);
    if (!task) {
      task = { resolved: false, resolvingRunId: null, submissions: [], reassessmentRequested: false };
      this.#tasks.set(taskId, task);
    }
    return task;
  }

  submit(taskId: string, runId: string, sameRobot: boolean, afterRecovery: boolean, outcome: Outcome): SubmitResult {
    const task = this.#task(taskId);
    const record: SubmissionRecord = { runId, sameRobot, afterRecovery, outcome, resolved: false };
    task.submissions.push(record);

    if (task.resolved) return { resolved: true, alreadyResolved: true };

    const projection = resolutionProjection(sameRobot, afterRecovery, outcome);
    if (projection.resolved) {
      task.resolved = true;
      task.resolvingRunId = runId;
      // Never directly restores a passport or approves a release - resolving the
      // route check only triggers a separate, independent reassessment request.
      task.reassessmentRequested = true;
      record.resolved = true;
    }
    return { resolved: task.resolved, alreadyResolved: false };
  }

  status(taskId: string) {
    const task = this.#tasks.get(taskId);
    if (!task) return null;
    return {
      resolved: task.resolved,
      resolvingRunId: task.resolvingRunId,
      submissionCount: task.submissions.length,
      reassessmentRequested: task.reassessmentRequested,
    };
  }

  history(taskId: string): readonly SubmissionRecord[] {
    return this.#tasks.get(taskId)?.submissions ?? [];
  }
}
