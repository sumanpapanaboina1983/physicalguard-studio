// Internal operation after identity resolution. Keep probe inputs separate.
export type Pose = Readonly<{
  xM: number
  yM: number
  headingRad: number
}>
export type Scene = Readonly<{
  runId: string
  seq: number
  pose: Pose
  cargo: ReadonlyArray<string>
  renderer: string
}>
export type Input = Readonly<{
  runId: string
  seq: number
  pose: Pose
  cargo: ReadonlyArray<string>
  mode: string
}>
export type Result = Readonly<{
  scene: Scene
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
