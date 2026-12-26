export * from "./MachineRegistry.ts";
export * from "./ManifestCodec.ts";
export * from "./ConfigurationService.ts";
export * from "./ManifestDiff.ts";
export * from "./CapabilityCatalog.ts";
export * from "./ProbeExtractor.ts";
export * from "./DriftClassifier.ts";
export * from "./CompositeMatcher.ts";
export const seedFleet = Object.freeze([
  { id: "R-104", name: "Atlas" },
  { id: "R-105", name: "Relay" },
]);
export function isDemoSubject(id: string, cfg: string) {
  return id === seedFleet[0]?.id && (cfg === "v1" || cfg === "v2");
}
