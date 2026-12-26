// Internal operation after identity resolution. Keep probe inputs separate.
export type Capability = Readonly<{
  id: string
  origin: string
  permission: string
  observationRefs: ReadonlyArray<string>
}>
export type Change = Readonly<{
  path: string
  before: string
  after: string
}>
export type Input = Readonly<{
  old: ReadonlyArray<Capability>
  new: ReadonlyArray<Capability>
  scope: string
}>
export type Result = Readonly<{
  driftSet: ReadonlyArray<Change>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
