# Supabase CLI: link, migrations, `default.mind`

Project ref: `iucxlokwmhtycucocmky`.

## 1. Login and link (one-time)

```powershell
cd c:\Users\kotla\Desktop\ar-demo
npx supabase login
npm run supabase:link
```

Or: `npx supabase link --project-ref iucxlokwmhtycucocmky`

## 2. Create migration (already done)

`supabase migration new new-migration` was run; files are under [supabase/migrations](../supabase/migrations/).

## 3. Push migrations to hosted DB

**Option A — linked project (recommended after `supabase link`):**

```powershell
npm run supabase:push
```

**Option B — database password only (no access token):**

```powershell
$env:SUPABASE_DB_PASSWORD = "<Database password from Dashboard → Database>"
npm run supabase:push:url
```

(`npm` scripts no longer call PowerShell with `-File`, so paths like `c:\Users\...` work reliably on Windows.)

If `npm run upload:mind` returns **row-level security policy** on Storage: apply latest migrations (`npm run supabase:push`). Upload uses **upsert** and needs both INSERT and UPDATE policies on `storage.objects` (see `20260414100000_storage_upload_upsert.sql`).

If DNS for `db.<ref>.supabase.co` fails in your network, run the same commands on a network that resolves Supabase DB hosts, or apply SQL manually: paste [20260414000000_mvp_projects_and_storage.sql](../supabase/migrations/20260414000000_mvp_projects_and_storage.sql) into the SQL Editor.

## 4. Upload `default.mind`

Repo includes [assets/target/default.mind](../assets/target/default.mind) (compiled from the official MindAR card example — use the same printed target as in their demo, or replace the file and re-upload).

Если в `mobile/.env` уже есть `EXPO_PUBLIC_SUPABASE_ANON_KEY`, достаточно из корня репозитория:

```bat
npm run upload:mind
```

Иначе вручную:

```bat
node scripts/upload-mind.mjs "PASTE_ANON_JWT_HERE"
```

(On Windows, run these from the repo root `ar-demo`, same folder as `package.json`.)

Then set `EXPO_PUBLIC_DEFAULT_MIND_URL` in `mobile/.env` to:

`https://iucxlokwmhtycucocmky.supabase.co/storage/v1/object/public/mind/default.mind`

## 5. Keys

- **Anon key** → `mobile/.env` and `web/ar-viewer/supabase-config.js` (browser).
- **Database password** → only for `db-push:url` or Dashboard SQL; never commit it.
