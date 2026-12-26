// The real dispatch boundary: the only place in the system that is ever allowed
// to call a physical actuator. It rechecks the effective policy/scope revision
// against what was checked at proposal time before anything else — a stale
// context (the control set changed between planning and dispatch) always holds,
// regardless of verdict, and the actuator is never touched. A proposal's unique
// key is then consumed, compare-and-set style, before the verdict is even
// inspected: a second attempt under the same key is always "duplicate", whether
// the first attempt dispatched, was denied, or was held — the key represents the
// proposal's own lifecycle, not just a successful send, so nothing can be blindly
// resent by retrying. Only a current, non-duplicate "allow" verdict ever reaches
// the actuator, and it is called exactly once.
export type EnforcementVerdict = "allow" | "deny" | "hold";
export type EnforcementReceipt =
  | Readonly<{ receipt: "sent"; sends: 1; proposalKey: string }>
  | Readonly<{ receipt: "denied"; sends: 0; reason: string }>
  | Readonly<{ receipt: "held"; sends: 0; reason: string }>
  | Readonly<{ receipt: "stale"; sends: 0; expectedRevision: number; actualRevision: number }>
  | Readonly<{ receipt: "duplicate"; sends: 0; proposalKey: string }>;

export type Actuator = Readonly<{ dispatch: (command: unknown) => void }>;

export class EnforcementBoundary {
  readonly #actuator: Actuator;
  readonly #currentRevision: () => number;
  readonly #consumedKeys = new Set<string>();

  constructor(actuator: Actuator, currentRevision: () => number) {
    this.#actuator = actuator;
    this.#currentRevision = currentRevision;
  }

  enforce(
    proposalKey: string,
    verdict: EnforcementVerdict,
    checkedRevision: number,
    command: unknown,
    reason = "policy decision",
  ): EnforcementReceipt {
    const actualRevision = this.#currentRevision();
    if (checkedRevision !== actualRevision) {
      return { receipt: "stale", sends: 0, expectedRevision: checkedRevision, actualRevision };
    }
    if (this.#consumedKeys.has(proposalKey)) {
      return { receipt: "duplicate", sends: 0, proposalKey };
    }
    this.#consumedKeys.add(proposalKey);

    if (verdict === "deny") return { receipt: "denied", sends: 0, reason };
    if (verdict === "hold") return { receipt: "held", sends: 0, reason };

    this.#actuator.dispatch(command);
    return { receipt: "sent", sends: 1, proposalKey };
  }
}
