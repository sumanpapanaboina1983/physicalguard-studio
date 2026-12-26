// Internal operation after identity resolution. Keep probe inputs separate.
export type Pose = Readonly<{
  xM: number
  yM: number
  headingRad: number
}>
export type Segment = Readonly<{
  id: string
  start: Pose
  end: Pose
}>
export type Input = Readonly<{
  routeVersion: string
  segments: ReadonlyArray<Segment>
  pose: Pose
}>
export type Result = Readonly<{
  offsetM: number
  closestSegment: string
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
