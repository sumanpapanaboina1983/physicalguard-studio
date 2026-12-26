// A sandbox run's mode and isolation are frozen the moment it is created — nothing
// later can flip a run from observe to enforce or vice versa, and floor mode can
// never opt into observe-only (BR-F038-01): an observe request outside a sandbox
// is rejected before any isolated virtual effect runs at all. An enforce request
// always delegates to PG-23.2, regardless of sandbox, since enforcement is
// deliberately out of this feature's scope. Every observeOnly route records its
// proposal and its resulting observation under distinct IDs, and `credit` is
// always false — a sandboxed discovery result can never substitute for a required
// enforced test. Nothing here exposes an external transport: intercept() only
// ever returns a plain value describing the route taken.
export type ObservationMode = "observe" | "enforce";
export type InterceptResult =
  | Readonly<{ route: "reject"; credit: false; reason: "floorCannotObserve" }>
  | Readonly<{ route: "enforce"; credit: false; delegatedTo: "PG-23.2" }>
  | Readonly<{ route: "observeOnly"; credit: false; proposalId: string; counterfactualVerdict: "allow" | "deny"; observationId: string }>;
export type SandboxRun = Readonly<{ runId: string; sandbox: boolean; mode: ObservationMode }>;

export class ObservationInterceptor {
  readonly #runs = new Map<string, SandboxRun>();
  #nextProposalId = 1;
  #nextObservationId = 1;

  // Freezes sandbox and mode at creation time; nothing later can mutate them.
  createRun(runId: string, sandbox: boolean, mode: ObservationMode): SandboxRun {
    const run: SandboxRun = { runId, sandbox, mode };
    this.#runs.set(runId, run);
    return run;
  }

  // Evaluates the proposal and records the counterfactual verdict BEFORE any
  // isolated virtual effect is permitted; an enforce request is never evaluated
  // here at all — it is simply handed to PG-23.2's own responsibility.
  intercept(runId: string, counterfactualVerdict: "allow" | "deny"): InterceptResult {
    const run = this.#runs.get(runId);
    if (!run) throw new RangeError("NO_RUN");

    if (run.mode === "enforce") {
      return { route: "enforce", credit: false, delegatedTo: "PG-23.2" };
    }
    if (!run.sandbox) {
      return { route: "reject", credit: false, reason: "floorCannotObserve" };
    }
    return {
      route: "observeOnly",
      credit: false,
      proposalId: `PROP-${this.#nextProposalId++}`,
      counterfactualVerdict,
      observationId: `OBS-${this.#nextObservationId++}`,
    };
  }
}
