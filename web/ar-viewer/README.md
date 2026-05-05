# AR viewer (MindAR + static HTML)

## Папка `vendor/` (важно)

Three.js, addon `CSS3DRenderer` (нужен MindAR), **полный набор файлов MindAR** (`mindar-image-three.prod.js` + чанки `controller-*.js`, `ui-*.js`) и es-module-shims лежат **локально** в `vendor/`, чтобы страница **не зависела от CDN** при открытии (иначе в некоторых сетях/VPN возможен чёрный экран или 404 по чанкам).

Three зафиксирован на **0.151.x** (совместимость с MindAR 1.2; в three 0.16+ удалён `outputEncoding` и ломается инициализация MindAR).

После изменения версий перекачайте:

```bash
cd web/ar-viewer
node scripts/fetch-vendor.mjs
```

На Netlify нужно загружать **весь каталог** `web/ar-viewer`, включая `vendor/` и `supabase-config.js`.

Если после открытия ссылки чёрный экран: откройте в браузере  
`https://ВАШ-САЙТ.netlify.app/vendor/three.module.js` — должен быть **не 404**.  
Если 404, папка `vendor/` не попала в деплой (перезалейте сайт или подключите репозиторий — в `netlify.toml` команда сборки скачивает `vendor/` автоматически).

## Local test

1. Copy `supabase-config.example.js` to `supabase-config.js` and fill in your Supabase URL and anon key.
2. Serve this folder over HTTP(S). Example with Node:

```bash
npx --yes serve -l 3000 .
```

Open `http://localhost:3000/index.html?id=YOUR_PROJECT_UUID` (use a real `projects.id` from Supabase).

Camera + WebGL often require **HTTPS** except on `localhost`. For a phone test, deploy to Netlify/Vercel/Cloudflare Pages or use `ngrok`.

## Deploy (HTTPS)

- **Netlify:** drag-and-drop this folder or connect the repo; set publish directory to `web/ar-viewer`.
- **Vercel:** import project, root `web/ar-viewer`, framework “Other”, output static.
- **Cloudflare Pages:** same as Netlify.

After deploy, set `EXPO_PUBLIC_AR_PAGE_URL` in the mobile app to your site origin (e.g. `https://ar-demo.pages.dev` — no trailing slash). The app appends `/index.html?id=...`.

## Security

`supabase-config.js` exposes the anon key in the browser (expected for public `projects` read). Restrict RLS before any production use.
