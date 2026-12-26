// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  proposalId: string
  actor: string
  version: number
  expiresAt: string
  choice: string
}>
export type Result = Readonly<{
  decision: string
  decisionId: string
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
