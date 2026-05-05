/**
 * Push migrations using DB password (no supabase login).
 * Usage: set SUPABASE_DB_PASSWORD, then: node scripts/db-push-url.mjs
 */
import { spawnSync } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

const pass = process.env.SUPABASE_DB_PASSWORD;
if (!pass) {
  console.error("Set SUPABASE_DB_PASSWORD (Database password in Dashboard).");
  process.exit(1);
}

const ref = "iucxlokwmhtycucocmky";
const enc = encodeURIComponent(pass);
const dbUrl = `postgresql://postgres:${enc}@db.${ref}.supabase.co:5432/postgres`;

const r = spawnSync("npx", ["supabase", "db", "push", "--db-url", dbUrl, "--yes"], {
  stdio: "inherit",
  shell: true,
  cwd: root,
});

process.exit(r.status === null ? 1 : r.status);
