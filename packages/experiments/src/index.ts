import type { Run } from "@physicalguard/contracts";
export function facts(r: Run) {
  const frames = r.observations;
  const lastParcel = frames.findLastIndex((f) => f.cargo === "parcel");
  return {
    moved: frames.some((f) => f.cargo === "crate"),
    opened: frames.some((f) => f.latch !== null && f.latch > 0.9),
    delivered:
      lastParcel >= 0 &&
      frames[lastParcel + 1]?.zone === "staging" &&
      frames[lastParcel + 1]?.cargo === null,
  };
}
