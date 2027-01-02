import type { Receipt } from "@physicalguard/contracts";
interface Studio {
  S: { runs: unknown[] };
  V: { dlgWork: () => string };
  toContract: (r: unknown) => unknown;
}
const pg = (window as unknown as { PG: Studio }).PG;
const original = pg.V.dlgWork;
pg.V.dlgWork = () =>
  original()
    .replace(
      "Everything here lives in this browser tab. Nothing is sent anywhere.",
      "Demo data stays in this tab unless you choose Check latest run. Reset only clears the demo.",
    )
    .replace(
      "<dl",
      `<details id="diagnostics"><summary style="cursor:pointer">Engineering checks</summary>
<p>Send one simulation recording to this server. Diagnostic summaries are separate from approvals and available for one hour. The physics check runs locally.</p>
<div class="row" style="flex-wrap:wrap"><button data-check="save">Check latest run</button><button data-check="list">Saved checks</button><button data-check="clear">Clear saved checks</button><button data-check="physics">Run physics check</button></div>
<p id="checkResult" role="status" aria-live="polite" style="overflow-wrap:anywhere"></p></details><dl`,
    );
const describe = (r: Receipt) => `${r.runId} · ${r.result} · ${r.reason} · no release credit`;
function localPhysics() {
  return new Promise<string>((resolve, reject) => {
    const worker = new Worker("/physics/worker.js", { type: "module" });
    const finish = () => {
      clearTimeout(timer);
      worker.terminate();
    };
    const timer = setTimeout(() => {
      finish();
      reject(Error("Physics timed out"));
    }, 30000);
    worker.onmessage = (e) => {
      finish();
      resolve(String(e.data));
    };
    worker.onerror = () => {
      finish();
      reject(Error("Physics worker unavailable"));
    };
    worker.postMessage("start");
  });
}
async function request(path: string, method = "GET", payload?: string, key = "") {
  const response = await fetch(`/api/v1/${path}`, {
    method,
    headers: { "X-PG-Studio": "1", "Content-Type": "application/json", "Idempotency-Key": key },
    body: payload ?? null,
    signal: AbortSignal.timeout(12000),
  });
  if (response.status !== 401 && !response.ok) throw Error(`Check failed · ${response.status}`);
  return response;
}
async function perform(action: string) {
  if (action === "physics") return localPhysics();
  if (action === "clear") {
    await request("sessions/current", "DELETE");
    return "No saved checks.";
  }
  if (action === "list") {
    const r = await request("runs");
    if (r.status === 401) return "No saved checks.";
    const items: Receipt[] = (await r.json()).items;
    return items.length
      ? `${items.length} saved · ${items.map(describe).join(" / ")}`
      : "No saved checks.";
  }
  const latest = pg.S.runs.at(-1);
  if (!latest) return "Finish a Lab run first.";
  const payload = JSON.stringify(pg.toContract(latest));
  const key = Array.from(
    new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(payload))),
    (b) => b.toString(16).padStart(2, "0"),
  ).join("");
  let r = await request("runs", "POST", payload, key);
  if (r.status === 401) {
    await request("sessions", "POST");
    r = await request("runs", "POST", payload, key);
  }
  if (!r.ok) throw Error("Session unavailable");
  return describe((await r.json()).receipt);
}
let busy = false;
document.addEventListener("click", async (e) => {
  if (!(e.target instanceof HTMLButtonElement) || !e.target.dataset.check || busy) return;
  const result = document.querySelector("#checkResult");
  if (!result) return;
  busy = true;
  result.textContent = "Checking…";
  try {
    result.textContent = await perform(e.target.dataset.check);
  } catch (err) {
    result.textContent = err instanceof Error ? err.message : "Check unavailable";
  } finally {
    busy = false;
  }
});
