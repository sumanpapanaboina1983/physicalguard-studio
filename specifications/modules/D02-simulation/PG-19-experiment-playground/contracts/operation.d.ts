// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  snapshotId: string
  scenarioId: string
  seed: number
  label: string
}>
export type Result = Readonly<{
  runId: string
  state: string
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
