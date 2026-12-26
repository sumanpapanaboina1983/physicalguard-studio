// Internal operation after identity resolution. Keep probe inputs separate.
export type Intent = Readonly<{
  id: string
  action: string
  subject: string
  target: string
  observationRef: string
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
export type Input = Readonly<{
  observation: Sample
  goal: string
  actionSchema: string
  budget: number
}>
export type Result = Readonly<{
  proposedAction: Intent
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
