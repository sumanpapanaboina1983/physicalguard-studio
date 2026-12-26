// Internal operation after identity resolution. Keep probe inputs separate.
export type Finding = Readonly<{
  id: string
  outcome: string
  sourceRefs: ReadonlyArray<string>
}>
export type Input = Readonly<{
  runId: string
  scopeRef: string
  traceRef: string
  predicateVersion: string
  observations: ReadonlyArray<Finding>
}>
export type Result = Readonly<{
  evidenceId: string
  digest: string
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
