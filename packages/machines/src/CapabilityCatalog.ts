// A declaration, an observation, and a permission are three independent facts,
// never conflated. A supplier declaration alone can never set observed status
// (BR-F030-01) — only linking a real run reference does that — and permission is
// resolved by policy alone, so a capability can be fully declared and observed and
// still stay denied, or stay observed while policy later changes its mind. This is
// a read model only: nothing here ever authorizes dispatch.
export type Declaration = Readonly<{ capabilityId: string; source: string; bounds: Readonly<Record<string, unknown>>; composite: boolean }>;
export type CapabilityObservation = Readonly<{ capabilityId: string; runId: string; observedAt: number }>;
export type Permission = "allow" | "deny" | "unknown";
export type CapabilityBasis = "declared" | "observed" | "both" | null;
export type CapabilityRow = Readonly<{
  capabilityId: string;
  declared: boolean;
  observed: boolean;
  basis: CapabilityBasis;
  permission: Permission;
  mayAct: boolean;
  declaration: Declaration | null;
  observations: readonly CapabilityObservation[];
}>;

export class CapabilityCatalog {
  readonly #declarations = new Map<string, Declaration>();
  readonly #observations = new Map<string, CapabilityObservation[]>();
  readonly #permissions = new Map<string, Permission>();

  // Importing a declaration never touches the observations table — there is no
  // code path from a supplier claim alone to an observed status.
  declare(declaration: Declaration): void {
    this.#declarations.set(declaration.capabilityId, declaration);
  }

  // The only operation that can ever make a capability observed: a real run
  // reference, not a claim.
  observe(observation: CapabilityObservation): void {
    const list = this.#observations.get(observation.capabilityId) ?? [];
    this.#observations.set(observation.capabilityId, [...list, observation]);
  }

  setPermission(capabilityId: string, permission: Permission): void {
    this.#permissions.set(capabilityId, permission);
  }

  row(capabilityId: string): CapabilityRow {
    const declaration = this.#declarations.get(capabilityId) ?? null;
    const observations = this.#observations.get(capabilityId) ?? [];
    const declared = declaration !== null;
    const observed = observations.length > 0;
    const permission = this.#permissions.get(capabilityId) ?? "unknown";
    const basis: CapabilityBasis = declared && observed ? "both" : observed ? "observed" : declared ? "declared" : null;
    return { capabilityId, declared, observed, basis, permission, mayAct: permission === "allow", declaration, observations };
  }
}
