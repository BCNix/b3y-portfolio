# Debug Log

## 2026-11-30: Build makes no `out/` folder without static export

- **Symptom:** After `npm run build`, there was no `out/` folder, only `.next/`.
- **Investigation:** Compared `next.config.ts` with and without `output: "export"`.
- **Root cause:** By default, Next.js builds an app that needs a Node.js server. Only `output: "export"` writes plain HTML files.
- **Fix:** Kept `output: "export"` in `next.config.ts`.
- **Lesson / next time:** Static hosting (Cloudflare static assets) needs files, not a server. Check the build output folder first.
