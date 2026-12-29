# Dera, the apartment app

Private app for one shared apartment, served at `/apartment11061`. Jobs, shared expenses, rent, hangouts and phone alerts.

This repository is public, so **never put names, rents, emails or photos in it.** Those live only in the app's own database (a Cloudflare Durable Object called `Apartment`).

- `src/core.js` all the rules (jobs, fines, money, alerts, who may see what). Runs on the server.
- `src/app.js`, `art.js`, `live.js`, `net.js`, `head.html`, `sw.js` the screens. After a change run `node apartment/tools/build.mjs live`, which writes `public/`.
- `server/worker.mjs` sign-in, permissions, photos, database. `google.mjs` checks Google's sign-in, `push.mjs` sends alerts.
- The website build copies `public/` to `dist/apartment11061`.

Tests: `node --test apartment/test/core.test.mjs apartment/test/push.test.mjs`. The end-to-end test `live.test.mjs` needs `npx wrangler dev --port 8787` with `SETUP_HASH` set to the base64url SHA-256 of `test-setup-code` and `GOOGLE_CERTS` set to `http://127.0.0.1:9111/`.

Never rename the `Apartment` class or delete its migration: that would erase the apartment's data.
