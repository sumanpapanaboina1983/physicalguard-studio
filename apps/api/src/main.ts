import { existsSync } from "node:fs";
import { openStore } from "@physicalguard/adapter-persistence";
import { server } from "./server.ts";
const ephemeral = process.argv.includes("--memory");
if (!ephemeral && existsSync(".env")) process.loadEnvFile();
const store = await openStore(ephemeral ? "memory" : undefined);
await store.migrate();
const port = Number(process.env.PORT ?? 4173);
const app = server(store, ephemeral ? undefined : process.env.PUBLIC_ORIGIN);
app.listen(port, "127.0.0.1", () =>
  console.log(
    "PhysicalGuard http://127.0.0.1:" +
      port +
      " · " +
      (ephemeral ? "memory" : (process.env.PG_STORE ?? "embedded")),
  ),
);
for (const sig of ["SIGINT", "SIGTERM"]) process.once(sig, () => app.close(() => void store.close()));
