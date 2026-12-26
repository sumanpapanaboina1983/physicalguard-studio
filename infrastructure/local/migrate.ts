import { existsSync } from "node:fs";
import { openStore } from "@physicalguard/adapter-persistence";
if (existsSync(".env")) process.loadEnvFile();
const store = await openStore();
try {
  await store.migrate();
  console.info("PhysicalGuard schema up to date");
} finally {
  await store.close();
}
