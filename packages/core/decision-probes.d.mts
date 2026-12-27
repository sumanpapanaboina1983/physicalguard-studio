// Ambient declarations for the narrow subset of decision-probes.mjs that .ts files
// import. The module itself stays plain JS by design (packages/core declares zero
// runtime dependencies); this only lets tsc see the shapes .ts consumers already rely on.
export declare function engineeringDocsGate(input: {
  cleanStart: boolean;
  notices: boolean;
  privateDependency: boolean;
}): { publish: boolean; reason?: string };

export declare function performanceCostGate(input: {
  samples: number;
  billing: unknown;
  workerLeaks: number;
}): { status: string; costKnown: unknown };

export declare function deploymentShipGate(input: {
  publicAccess: boolean;
  correctBuild: boolean;
  worker: boolean;
  scopedRead: boolean;
}): { ship: boolean; reason?: string };
