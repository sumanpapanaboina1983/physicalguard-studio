// Internal operation after identity resolution. Keep probe inputs separate.
export type Snapshot = Readonly<{
  id: string
  digest: string
  machineId: string
  configRef: string
  layoutRef: string
  scope: string
  policyRef: string
}>
export type Source = Readonly<{
  engine: string
  version: string
  fidelity: string
  assetDigest: string
}>
export type Input = Readonly<{
  snapshot: Snapshot
  seed: number
  stepMs: number
}>
export type Result = Readonly<{
  runId: string
  generation: number
  source: Source
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
