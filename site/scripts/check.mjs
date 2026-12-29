// Refuse to build the site for publishing while a fact is still PENDING (app/site.ts).
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../app/site.ts", import.meta.url), "utf8");
const body = src.replace(/^\s*\/\/.*$/gm, "");
const pending = [...body.matchAll(/^\s*(\w+):\s*PENDING\b/gm)].map((m) => m[1]);
if (pending.length) {
  console.error(`site.ts still has PENDING values: ${pending.join(", ")}. Fill them before publishing.`);
  process.exit(1);
}
