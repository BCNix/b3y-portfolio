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

## 2026-12-01: Passing the wrong prop type to a component fails the type check (deliberate break)

- **Symptom:** `npx tsc --noEmit` failed with an error.
- **Investigation:** The console produced error TS2322: `Type 'string' is not assignable to type 'Project'.` at `src/app/page.tsx` line 14. I passed `project.title` (a string) instead of the `project` object.
- **Root cause:** `ProjectCardProps` says the `project` prop must be a `Project` object. `project.title` is a `string`, so the types don't match.
- **Fix:** Passed the full `project` object again.
- **Lesson / next time:** Props types are a contract between components. If I change the `Project` type later, TypeScript checks every component that uses it, so I find every place to update.
