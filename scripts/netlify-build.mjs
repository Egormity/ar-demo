/**
 * Сборка для Netlify: пути не зависят от cwd (важно: --prefix ../compile-mind-tool из корня репо
 * указывает на /opt/build/compile-mind-tool и ломает деплой).
 */
import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const fetchVendor = path.join(root, "web", "ar-viewer", "scripts", "fetch-vendor.mjs");
const compileMindDir = path.join(root, "web", "compile-mind-tool");

function run(cmd, args, opts = {}) {
  const shell =
    process.platform === "win32" && (cmd === "npm" || cmd === "npx");
  const r = spawnSync(cmd, args, {
    stdio: "inherit",
    shell,
    cwd: root,
    ...opts,
  });
  if (r.status !== 0) {
    process.exit(r.status ?? 1);
  }
}

if (!fs.existsSync(fetchVendor)) {
  console.error("Missing:", fetchVendor);
  process.exit(1);
}
if (!fs.existsSync(path.join(compileMindDir, "package.json"))) {
  console.error("Missing:", path.join(compileMindDir, "package.json"));
  process.exit(1);
}

run(process.execPath, [fetchVendor]);
run("npm", [
  "install",
  "--include=dev",
  "--prefix",
  compileMindDir,
]);
run("npm", ["run", "build", "--prefix", compileMindDir]);

const arViewer = path.join(root, "web", "ar-viewer");
const mustExist = [
  "index.html",
  "compile-mind/index.html",
  "vendor/three.module.js",
  "vendor/mindar-image-three.prod.js",
  "_redirects",
];
for (const rel of mustExist) {
  const p = path.join(arViewer, rel);
  if (!fs.existsSync(p)) {
    console.error("Netlify publish check failed, missing:", rel);
    process.exit(1);
  }
}
console.log("OK: web/ar-viewer has index.html, compile-mind, vendor, _redirects");
