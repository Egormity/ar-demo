/**
 * Upload assets/target/default.mind → Storage bucket "mind" / default.mind
 *
 * Key (first match wins):
 *   - mobile/.env → EXPO_PUBLIC_SUPABASE_ANON_KEY (same as Expo)
 *   - env SUPABASE_ANON_KEY
 *   - argv: node scripts/upload-mind.mjs "<anon_jwt>"
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const filePath = path.join(root, "assets", "target", "default.mind");

/** Minimal .env loader (no dependency). Does not override existing process.env. */
function loadDotEnv(filePath) {
  if (!fs.existsSync(filePath)) return;
  for (const line of fs.readFileSync(filePath, "utf8").split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const i = t.indexOf("=");
    if (i <= 0) continue;
    const key = t.slice(0, i).trim();
    let val = t.slice(i + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = val;
  }
}

loadDotEnv(path.join(root, "mobile", ".env"));

const supabaseUrl = (
  process.env.SUPABASE_URL ||
  process.env.EXPO_PUBLIC_SUPABASE_URL ||
  "https://iucxlokwmhtycucocmky.supabase.co"
).replace(/\/$/, "");

const key = (
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  process.argv[2] ||
  ""
).trim();

if (!key) {
  console.error(
    "Missing anon key. Set EXPO_PUBLIC_SUPABASE_ANON_KEY in mobile/.env\n" +
      'Or run: node scripts/upload-mind.mjs "<anon_jwt>"'
  );
  process.exit(1);
}
if (!fs.existsSync(filePath)) {
  console.error("Missing file:", filePath);
  process.exit(1);
}

const buf = fs.readFileSync(filePath);
const uploadUrl = `${supabaseUrl}/storage/v1/object/mind/default.mind`;

const res = await fetch(uploadUrl, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${key}`,
    apikey: key,
    "x-upsert": "true",
    "Content-Type": "application/octet-stream",
  },
  body: buf,
});

if (!res.ok) {
  const t = await res.text();
  console.error(res.status, t);
  process.exit(1);
}

console.log("Upload OK.");
console.log("Public URL:", `${supabaseUrl}/storage/v1/object/public/mind/default.mind`);
