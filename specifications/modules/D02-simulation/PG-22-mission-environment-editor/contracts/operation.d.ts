// Internal operation after identity resolution. Keep probe inputs separate.
export type Change = Readonly<{
  path: string
  before: string
  after: string
}>
export type Zone = Readonly<{
  id: string
  xM: number
  yM: number
  widthM: number
  heightM: number
}>
export type Input = Readonly<{
  baseId: string
  mission: string
  site: string
  zonePatch: Zone
  seed: number
}>
export type Result = Readonly<{
  diff: ReadonlyArray<Change>
  id: string
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
