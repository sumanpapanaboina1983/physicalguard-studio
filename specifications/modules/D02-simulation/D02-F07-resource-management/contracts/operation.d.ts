// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  workspace: string
  run: string
  deadline: string
  byteLimit: number
}>
export type Result = Readonly<{
  leaseId: string
  expiresAt: string
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
