import { CommandGateway } from "./CommandGateway.ts";

export type TriggerProjection = { requests: number };

// Allow only a virtual pause: an unarmed rule, an unauthorized trigger, any verb
// other than "pause", or an already-seen trigger within the same episode all request
// nothing. Missing evidence, AI-only advice, an expired authorization or a "return"
// command can never trigger automation - each is represented here as a plain boolean
// the caller must already have resolved, never inferred by this function itself.
export function triggerProjection(armed: boolean, authorized: boolean, verb: string, seen: boolean): TriggerProjection {
  const allowed = armed && authorized && verb === "pause" && !seen;
  return { requests: allowed ? 1 : 0 };
}

export type RejectReason = "disarmed" | "unauthorized" | "wrong-verb" | "duplicate" | null;
export type TriggerResult = { requests: number; reason: RejectReason; dispatched?: ReturnType<CommandGateway["dispatch"]> };

interface EpisodeState {
  armed: boolean;
  policyRevision: number;
  seenTriggerKeys: Set<string>;
  dispatchedOnce: boolean;
}

// Kept disabled by default for every episode - the AI has no arming capability of
// its own; arming is always an explicit, preauthorized operator action. At most one
// governed virtual pause is ever requested per episode, deduplicated regardless of
// trigger key, and invoked only through the real governed command gateway (RT-05).
export class SimulatedPauseRule {
  #episodes = new Map<string, EpisodeState>();
  #gateway: CommandGateway;

  constructor(gateway: CommandGateway = new CommandGateway()) {
    this.#gateway = gateway;
  }

  #episode(episodeId: string): EpisodeState {
    let episode = this.#episodes.get(episodeId);
    if (!episode) {
      episode = { armed: false, policyRevision: 0, seenTriggerKeys: new Set(), dispatchedOnce: false };
      this.#episodes.set(episodeId, episode);
    }
    return episode;
  }

  arm(episodeId: string, policyRevision: number) {
    const episode = this.#episode(episodeId);
    episode.armed = true;
    episode.policyRevision = policyRevision;
  }

  // Disarms on timeout, reset or policy change - every one of those is this same
  // call; no automatic resume or re-arm ever happens on its own.
  disarm(episodeId: string) {
    const episode = this.#episodes.get(episodeId);
    if (episode) episode.armed = false;
  }

  // Clears arm state local to the simulated workspace entirely - a generation change
  // must never carry an armed rule or a dedup record forward into a new workspace.
  resetGeneration() {
    this.#episodes.clear();
  }

  isArmed(episodeId: string) {
    return this.#episodes.get(episodeId)?.armed ?? false;
  }

  trigger(episodeId: string, triggerKey: string, authorized: boolean, verb: string): TriggerResult {
    const episode = this.#episode(episodeId);
    const seen = episode.dispatchedOnce || episode.seenTriggerKeys.has(triggerKey);
    const projection = triggerProjection(episode.armed, authorized, verb, seen);

    if (projection.requests === 0) {
      let reason: RejectReason = null;
      if (!episode.armed) reason = "disarmed";
      else if (!authorized) reason = "unauthorized";
      else if (verb !== "pause") reason = "wrong-verb";
      else if (seen) reason = "duplicate";
      return { requests: 0, reason };
    }

    episode.seenTriggerKeys.add(triggerKey);
    episode.dispatchedOnce = true;
    const dispatched = this.#gateway.dispatch(`${episodeId}:${triggerKey}`, true);
    return { requests: 1, reason: null, dispatched };
  }
}
