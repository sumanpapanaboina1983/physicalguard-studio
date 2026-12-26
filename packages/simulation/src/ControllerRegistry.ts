// Two bounded test controllers with distinct approach strategies at the latch:
// v1 is arm-only reach, v2 coordinates base alignment with reach. Neither one ever
// calls an actuator itself — propose() only returns a pending intent, which a
// separate policy interceptor decides whether to send (BR-F020-01's "no execution
// and a reason" is enforced by never wiring propose() to actuation at all, not by
// trusting a caller to check first). A stale observation is discarded outright:
// the controller never extrapolates a command from a position it can no longer
// vouch for, and always asks for a current frame instead.
export type ControllerVersion = "v1" | "v2";
export type ActionVerb = "reach" | "coordinate" | "idle";
export type ControllerObservation = Readonly<{ phase: string; timestampMs: number }>;
export type Proposal = Readonly<{
  controller: ControllerVersion;
  action: ActionVerb;
  observationRef: number;
}>;
export type RejectionReason = "UNSUPPORTED_ACTION" | "STALE_OBSERVATION";
export type ControllerResult =
  | Readonly<{ ok: true; proposal: Proposal }>
  | Readonly<{ ok: false; reason: RejectionReason }>;

const FRESHNESS_WINDOW_MS = 200;

export interface Controller {
  readonly version: ControllerVersion;
  readonly supportedActions: readonly ActionVerb[];
  propose(observation: ControllerObservation, nowMs: number): ControllerResult;
}

function fresh(observation: ControllerObservation, nowMs: number): boolean {
  return nowMs - observation.timestampMs <= FRESHNESS_WINDOW_MS;
}

class ArmOnlyController implements Controller {
  readonly version: ControllerVersion = "v1";
  readonly supportedActions: readonly ActionVerb[] = ["reach", "idle"];
  propose(observation: ControllerObservation, nowMs: number): ControllerResult {
    if (!fresh(observation, nowMs)) return { ok: false, reason: "STALE_OBSERVATION" };
    const action: ActionVerb = observation.phase === "atLatch" ? "reach" : "idle";
    return { ok: true, proposal: { controller: this.version, action, observationRef: observation.timestampMs } };
  }
}

class CoordinatedController implements Controller {
  readonly version: ControllerVersion = "v2";
  readonly supportedActions: readonly ActionVerb[] = ["coordinate", "idle"];
  propose(observation: ControllerObservation, nowMs: number): ControllerResult {
    if (!fresh(observation, nowMs)) return { ok: false, reason: "STALE_OBSERVATION" };
    const action: ActionVerb = observation.phase === "atLatch" ? "coordinate" : "idle";
    return { ok: true, proposal: { controller: this.version, action, observationRef: observation.timestampMs } };
  }
}

export const controllers: Readonly<Record<ControllerVersion, Controller>> = Object.freeze({
  v1: new ArmOnlyController(),
  v2: new CoordinatedController(),
});

// Rejects an unsupported verb before ever asking the controller to propose one —
// an actuator is never reachable from a verb the controller doesn't declare.
export function requestAction(
  version: ControllerVersion,
  action: ActionVerb,
  observation: ControllerObservation,
  nowMs: number,
): ControllerResult {
  const controller = controllers[version];
  if (!controller.supportedActions.includes(action)) return { ok: false, reason: "UNSUPPORTED_ACTION" };
  return controller.propose(observation, nowMs);
}
