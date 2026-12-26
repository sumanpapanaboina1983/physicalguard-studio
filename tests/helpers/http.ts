import { once } from "node:events";
import { server } from "../../apps/api/src/server.ts";
import { openStore } from "@physicalguard/adapter-persistence";
export async function start(mode = "memory") {
  const store = await openStore(mode);
  await store.migrate();
  const app = server(store);
  app.listen(0, "127.0.0.1");
  await once(app, "listening");
  const address = app.address();
  if (!address || typeof address === "string") throw Error("no port");
  const url = `http://127.0.0.1:${address.port}`;
  const call = (
    path: string,
    method = "GET",
    cookie = "",
    data?: unknown,
    extra: Record<string, string> = {},
  ) =>
    fetch(`${url}/api/v1/${path}`, {
      method,
      body: data === undefined ? null : JSON.stringify(data),
      headers: {
        cookie,
        "Content-Type": "application/json",
        "X-PG-Studio": "1",
        "Idempotency-Key": "test",
        ...extra,
      },
    });
  const session = async () => {
    const r = await call("sessions", "POST");
    return r.headers.get("set-cookie")!.split(";")[0]!;
  };
  return {
    store,
    url,
    call,
    session,
    close: async () => {
      app.close();
      await once(app, "close");
      await store.close();
    },
  };
}
