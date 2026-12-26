export function logRequest(method: string, status: number, elapsedMs: number) {
  console.info(JSON.stringify({ event: "http", method, status, elapsedMs: Math.round(elapsedMs) }));
}
