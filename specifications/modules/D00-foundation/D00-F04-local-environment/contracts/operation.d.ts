// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  namespace: string
  fixtureVersion: string
  clock: string
}>
export type Result = Readonly<{
  session: string
  generation: number
  machineIds: ReadonlyArray<string>
  evidenceIds: ReadonlyArray<string>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
