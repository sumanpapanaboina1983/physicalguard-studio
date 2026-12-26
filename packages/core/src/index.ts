import { Problem } from "@physicalguard/contracts";
export function invariant(value: unknown, code: string): asserts value {
  if (!value) throw new Problem(422, code);
}
export function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value !== null && typeof value === "object") {
    const record = value as Record<string, unknown>;
    return (
      "{" +
      Object.keys(record)
        .sort()
        .map((k) => `${JSON.stringify(k)}:${canonical(record[k])}`)
        .join(",") +
      "}"
    );
  }
  return JSON.stringify(value);
}
