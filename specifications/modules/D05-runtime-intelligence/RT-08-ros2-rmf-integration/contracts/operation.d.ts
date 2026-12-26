// Internal operation after identity resolution. Keep probe inputs separate.
export type Edge = Readonly<{
  from: string
  to: string
  kind: string
}>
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
export type Transform = Readonly<{
  frame: string
  xM: number
  yM: number
  yawRad: number
}>
export type Input = Readonly<{
  recording: string
  frameMap: ReadonlyArray<Transform>
  timeBase: number
  robotMap: ReadonlyArray<Edge>
}>
export type Result = Readonly<{
  samples: ReadonlyArray<Sample>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
