// Internal operation after identity resolution. Keep probe inputs separate.
export type Change = Readonly<{
  path: string
  before: string
  after: string
}>
export type Input = Readonly<{
  machineId: string
  parentId: string
  expectedRevision: number
  patch: ReadonlyArray<Change>
}>
export type Result = Readonly<{
  candidateId: string
  revision: number
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
