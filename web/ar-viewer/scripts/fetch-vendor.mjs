/**
 * Перекачать vendor с jsDelivr (если обновляете версии three/mind-ar).
 * Запуск: node scripts/fetch-vendor.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const vendor = path.join(__dirname, "..", "vendor");
const base = "https://cdn.jsdelivr.net/npm";
/** MindAR 1.2.x выставляет renderer.outputEncoding; в three ≥0.160 это API убрано → ломается AR. */
const THREE_VER = "0.151.0";

const files = [
  [`three@${THREE_VER}/build/three.module.js`, "three.module.js"],
  // MindAR импортирует bare specifier three/addons/... — нужен локальный файл + import map
  [
    `three@${THREE_VER}/examples/jsm/renderers/CSS3DRenderer.js`,
    "CSS3DRenderer.js",
  ],
  // Чанки rollup к mindar-image-three.prod.js (относительные import "./...")
  ["mind-ar@1.2.2/dist/controller-495b585f.js", "controller-495b585f.js"],
  ["mind-ar@1.2.2/dist/ui-85e81035.js", "ui-85e81035.js"],
  ["mind-ar@1.2.2/dist/mindar-image-three.prod.js", "mindar-image-three.prod.js"],
  ["es-module-shims@1.10.0/dist/es-module-shims.js", "es-module-shims.js"],
];

fs.mkdirSync(vendor, { recursive: true });

for (const [remote, local] of files) {
  const url = `${base}/${remote}`;
  const out = path.join(vendor, local);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
  console.log("OK", local, fs.statSync(out).size);
}
