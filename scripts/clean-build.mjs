// Removes the previous production build before a clean one, but keeps
// .next/dev: a `next dev` running from this folder owns it, and deleting it
// pulls the files out from under that server.
import { readdirSync, rmSync } from "node:fs";

const dir = new URL("../.next/", import.meta.url);
let entries = [];
try {
  entries = readdirSync(dir);
} catch {
  process.exit(0);
}
for (const name of entries) {
  if (name !== "dev") rmSync(new URL(name, dir), { recursive: true, force: true });
}
