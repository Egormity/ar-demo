# Android smoke test (manual)

Prerequisites:

- `supabase/migrations/...sql` applied; buckets `images`, `videos`, `mind` public; `default.mind` uploaded; `EXPO_PUBLIC_*` set in `mobile/.env`.
- `web/ar-viewer` deployed to HTTPS; `supabase-config.js` on the server matches your project.

Steps:

1. `cd mobile && npx expo start`, open on device with Expo Go or dev build.
2. Grant **photos** when picking image/video; grant **camera** when the AR page asks (WebView / system dialog).
3. Create flow: pick image → pick video → Upload. You should land on QR.
4. Tap **Open AR in app (WebView)** — page loads, camera preview appears, point at the **physical target** used to compile `default.mind`.
5. Confirm overlay video plays when the target is found and pauses when lost.

If the camera stays black: confirm HTTPS URL, Android `CAMERA` in `app.json`, and that the device browser can open the same AR URL outside the app.
