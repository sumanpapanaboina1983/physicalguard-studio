// Internal operation after identity resolution. Keep probe inputs separate.
export type Pose = Readonly<{
  xM: number
  yM: number
  headingRad: number
}>
export type Zone = Readonly<{
  id: string
  xM: number
  yM: number
  widthM: number
  heightM: number
}>
export type Input = Readonly<{
  siteVersion: string
  zones: ReadonlyArray<Zone>
  fixture: string
  startPose: Pose
}>
export type Result = Readonly<{
  world: string
  initialPoses: ReadonlyArray<Pose>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
