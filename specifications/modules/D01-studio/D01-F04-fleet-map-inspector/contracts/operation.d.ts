// Internal operation after identity resolution. Keep probe inputs separate.
export type Pose = Readonly<{
  xM: number
  yM: number
  headingRad: number
}>
export type Sample = Readonly<{
  machineId: string
  runId: string
  seq: number
  timeMs: number
  pose: Pose
  speedMps: number
}>
export type Input = Readonly<{
  machineId: string
  sequence: number
  route: string
  scope: string
}>
export type Result = Readonly<{
  inspector: Sample
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
