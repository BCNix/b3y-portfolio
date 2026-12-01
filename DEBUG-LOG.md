# Debug Log

## 2026-11-30: Build makes no `out/` folder without static export

- **Symptom:** After `npm run build`, there was no `out/` folder, only `.next/`.
- **Investigation:** Compared `next.config.ts` with and without `output: "export"`.
- **Root cause:** By default, Next.js builds an app that needs a Node.js server. Only `output: "export"` writes plain HTML files.
- **Fix:** Kept `output: "export"` in `next.config.ts`.
- **Lesson / next time:** Static hosting (Cloudflare static assets) needs files, not a server. Check the build output folder first.

## 2026-11-30: Removing a required field fails the type check (deliberate break)

- **Symptom:** `npx tsc --noEmit` failed with an error.
- **Investigation:** The console produced error TS2741: `Property 'summary' is missing in type '{...}' but required in type 'Project'.` at `src/data/site.ts` line 102.
- **Root cause:** `projects` is typed as `Project[]`, so every object in it must have all required fields. `summary` is required because it has no `?` (optional field).
- **Fix:** Added `summary` back. `npx tsc --noEmit` printed nothing, so there are no errors.
- **Lesson / next time:** TypeScript catches a missing required field at build time, before any visitor sees a broken page. `npm run build` runs the same check, so CI will block this too.
