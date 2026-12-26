// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  nodeVersion: string
  sourceDigest: string
  workspaceMap: ReadonlyArray<string>
}>
export type Result = Readonly<{
  workspace: string
  filesAdded: ReadonlyArray<string>
  preserved: ReadonlyArray<string>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
