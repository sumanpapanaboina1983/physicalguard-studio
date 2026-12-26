import { existsSync } from "node:fs";
import { openStore } from "@physicalguard/adapter-persistence";
import { server } from "./server.ts";
const ephemeral = process.argv.includes("--memory");
if (!ephemeral && existsSync(".env")) process.loadEnvFile();
const store = await openStore(ephemeral ? "memory" : undefined);
await store.migrate();
// Amplify Gen 3's Node.js adapter runs the server behind a Lambda Web Adapter-style wrapper
// that names the address it expects as one "host:port" string, not separate HOST/PORT
// variables: bind there when it's set, and fall back to the usual loopback port otherwise.
const [lambdaHost, lambdaPort] = process.env.AWS_LAMBDA_HTTP_ENDPOINT?.split(":") ?? [];
const host = lambdaHost ?? "127.0.0.1";
const port = Number(lambdaPort ?? process.env.PORT ?? 4173);
const app = server(store, ephemeral ? undefined : process.env.PUBLIC_ORIGIN);
app.listen(port, host, () =>
  console.log(
    "PhysicalGuard http://" +
      host +
      ":" +
      port +
      " · " +
      (ephemeral ? "memory" : (process.env.PG_STORE ?? "embedded")),
  ),
);
for (const sig of ["SIGINT", "SIGTERM"]) process.once(sig, () => app.close(() => void store.close()));
