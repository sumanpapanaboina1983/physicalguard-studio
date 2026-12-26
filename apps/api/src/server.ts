import { createServer, type IncomingMessage } from "node:http";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { Problem, TTL, type Receipt, type Store } from "@physicalguard/contracts";
import { logRequest } from "@physicalguard/adapter-telemetry";
import { assess } from "@physicalguard/authorization";
import { facts } from "@physicalguard/experiments";
import { canonical } from "@physicalguard/core";
import { parse } from "./parse.ts";
const hash = (v: string) => createHash("sha256").update(v).digest("hex");
const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".wasm": "application/wasm",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
};
const limit = 1024 * 1024;
function depth(obj: unknown, n = 0) {
  if (n > 12) throw new Problem(422, "NESTING");
  if (obj && typeof obj === "object") for (const value of Object.values(obj)) depth(value, n + 1);
}
async function body(req: IncomingMessage) {
  if (req.headers["content-type"]?.split(";")[0] !== "application/json")
    throw new Problem(415, "EXPECTED_JSON");
  if (Number(req.headers["content-length"]) > limit) throw new Problem(413, "SIZE");
  let size = 0;
  const parts: Buffer[] = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw new Problem(413, "SIZE");
    parts.push(chunk);
  }
  let x: unknown;
  try {
    x = JSON.parse(Buffer.concat(parts).toString());
  } catch {
    throw new Problem(400, "INVALID_JSON");
  }
  depth(x);
  return x;
}
export function server(store: Store, publicOrigin?: string) {
  return createServer({ requestTimeout: 15000 }, async (req, res) => {
    const start = performance.now(),
      method = req.method ?? "GET";
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; worker-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'",
    );
    const json = (status: number, obj: unknown) => {
      res.writeHead(status, { "Content-Type": "application/json" });
      res.end(JSON.stringify(obj));
    };
    try {
      const origin = publicOrigin ?? `http://127.0.0.1:${req.socket.localPort}`;
      if (
        req.headers.host !== new URL(origin).host ||
        (req.headers.origin && req.headers.origin !== origin)
      )
        throw new Problem(403, "ORIGIN");
      const route = new URL(req.url ?? "/", origin).pathname;
      if (!route.startsWith("/api/")) {
        const file = route === "/" ? "/index.html" : route;
        // MuJoCo Embind compiles bindings. Limit JS evaluation to the dedicated static worker.
        if (file === "/physics/worker.js")
          res.setHeader(
            "Content-Security-Policy",
            "default-src 'none'; script-src 'self' 'unsafe-eval'; connect-src 'self'",
          );
        const mime = types[extname(file)];
        if (
          !mime ||
          !/^\/(?:index\.html|bridge\.js|(?:js|css|physics)\/[\w.-]+)$/.test(file) ||
          !["GET", "HEAD"].includes(method)
        )
          throw new Problem(404, "UNKNOWN");
        const b = await readFile(`dist/studio${file}`).catch(() => null);
        if (!b) throw new Problem(404, "UNKNOWN");
        res.writeHead(200, { "Content-Type": mime });
        res.end(method === "GET" ? b : undefined);
        return;
      }
      res.on("finish", () => logRequest(method, res.statusCode, performance.now() - start));
      if (route === "/api/v1/health" && method === "GET")
        return json(200, { status: "ok", version: "3.0.0" });
      if (method !== "GET" && req.headers["x-pg-studio"] !== "1")
        throw new Problem(403, "HEADER_REQUIRED");
      const now = Date.now();
      const cookie = (token: string, ttl: number) =>
        res.setHeader(
          "Set-Cookie",
          "pgsid=" +
            token +
            "; Path=/; SameSite=Strict; HttpOnly; Max-Age=" +
            ttl +
            (origin.startsWith("https:") ? "; Secure" : ""),
        );
      if (method === "POST" && route === "/api/v1/sessions") {
        const token = randomBytes(32).toString("hex");
        await store.create({ key: hash(token), expiresMs: now + TTL });
        cookie(token, TTL / 1000);
        return json(201, { expiresMs: now + TTL });
      }
      const token = req.headers.cookie?.match(/(?:^|;\s*)pgsid=([a-f0-9]{64})(?:;|$)/)?.[1];
      if (!token) throw new Problem(401, "SESSION_REQUIRED");
      const sid = hash(token);
      if (method === "DELETE" && route === "/api/v1/sessions/current") {
        await store.remove(sid, now);
        cookie("", 0);
        return json(200, { cleared: true });
      }
      if (route === "/api/v1/workspace" && method === "GET")
        return json(200, await store.workspace(sid, now));
      if (route === "/api/v1/workspace/reset" && method === "POST") {
        const payload = await body(req);
        const requestGeneration =
          payload && typeof payload === "object" && "requestGeneration" in payload
            ? (payload as { requestGeneration: unknown }).requestGeneration
            : undefined;
        if (!Number.isSafeInteger(requestGeneration) || (requestGeneration as number) < 1)
          throw new Problem(400, "BAD_GENERATION");
        const outcome = await store.resetWorkspace(sid, now, requestGeneration as number);
        return json(outcome.result === "seeded" ? 200 : 409, outcome);
      }
      const runMatch = route.match(/^\/api\/v1\/runs\/([^/]+)$/);
      if (runMatch && method === "GET") {
        const receipt = await store.get(sid, now, runMatch[1]!);
        // A foreign id and a missing id get the same response: existence is not revealed.
        if (!receipt) throw new Problem(404, "UNKNOWN");
        return json(200, receipt);
      }
      if (route === "/api/v1/runs") {
        if (method === "GET") return json(200, { items: await store.list(sid, now) });
        if (method === "POST") {
          const key = req.headers["idempotency-key"];
          if (typeof key !== "string" || !/^[a-zA-Z0-9_-]{1,80}$/.test(key))
            throw new Problem(400, "KEY_REQUIRED");
          const raw = await body(req);
          // A forged reviewer claim grants no data or decision: rejected before parsing.
          if (raw && typeof raw === "object" && !Array.isArray(raw) && "reviewer" in raw)
            throw new Problem(403, "REVIEWER_CLAIM_REJECTED");
          const run = parse(raw);
          const value: Receipt = {
            id: randomUUID(),
            digest: hash(canonical(run)),
            runId: run.runId,
            createdAt: new Date().toISOString(),
            mission: run.scope.mission,
            cutoffMs: run.terminal.cutoffMs,
            trust: "unverified-browser",
            releaseCredit: false,
            ...assess(run, facts(run)),
          };
          const result = await store.record(sid, Date.now(), key, value);
          return json(result.replayed ? 200 : 201, result);
        }
      }
      throw new Problem(404, "UNKNOWN");
    } catch (err) {
      const e = err instanceof Problem ? err : new Problem(500, "INTERNAL");
      json(e.status, { error: e.message });
    }
  });
}
