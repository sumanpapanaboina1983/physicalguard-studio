// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  snapshotId: string
  scenarioIds: ReadonlyArray<string>
  seed: number
}>
export type Result = Readonly<{
  suiteId: string
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
