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

## 2026-12-02: Dynamic route without `generateStaticParams` fails a static export build (deliberate break)

- **Symptom:** `npm run build` failed with an error.
- **Investigation:** The console produced error: `Error: Page "/projects/[slug]" is missing "generateStaticParams()" so it cannot be used with "output: export" config.`
- **Root cause:** With `output: export` enables static exports (Next.js pre-renders every route into static HTML, CSS, and JavaScript files inside an out/ directory), there's no server to render pages when someone visits. Next.js must know every slug at build time to write one HTML file per slug. Without `generateStaticParams`, it can't know which pages to create, so it refuses to build.
- **Fix:** Restored `generateStaticParams`. It returns an array of { slug } objects, one per project. `npm run build` then passed and created `out/projects/portfolio-on-cloudflare/index.html`.
- **Lesson / next time:** Static export plus a dynamic route means I must list every param at build time. A new project only goes live after a rebuild.

## 2026-12-08: The decorative wash image was the LCP element, and it was lazy-loaded.

- **Symptom:** In dev, the browser console warned: `Image with src "/wash-green.webp" was detected as the Largest Contentful Paint (LCP). Please add the loading="eager" property if this image is above the fold.`
- **Investigation:** I expected the portrait to be the LCP element, because it's the main image and it already had `preload`. I compared the two images' size on screen. The portrait is w x 1.79w (about 1.79 w²). The wash is 136% of the portrait's width and square, so it's 1.36w x 1.36w (about 1.85 w²). The wash covers slightly more area.
- **Root cause:** Chrome picks the LCP element by the largest painted area, not by importance, so the decorative wash won. `next/image` sets `loading=lazy` by default, so the browser waited until layout confirmed the wash was on screen before starting to download it. The element my LCP score depends on started loading late.
- **Fix:** Added `loading="eager"` to the wash `<Image>`, so it downloads as soon as the HTML reaches it. I kept `preload` only on the portrait: the Next.js docs say not to preload when different images could be the LCP at different screen sizes. After a reload, the warning was gone.
- **Lesson / next time:** "Above the fold" images should never be lazy. LCP is measured by size on screen, so a large decorative image can be the LCP element. Check which element Lighthouse picks as LCP, don't assume. Use `preload` for one critical image and `loading=eager` for other images on the first screen.

## 2026-12-17: Clicking a section link a second time doesn't scroll back to the section

- **Symptom:** On the home page, clicking "See my work" or the "Projects" nav link scrolled to the Projects section the first time. After scrolling away and clicking the same link again, nothing happened: the URL stayed `/#projects` and the page didn't move.
- **Investigation:** I clicked "See my work" in the Hero: it scrolled to the Projects section. I scrolled down, back up, and clicked the same button again: it didn't move. When I used a plain `<a>` instead of `<Link>`, it landed on the Projects section every time. From a project page, `<Link href="/#projects">` worked, because the URL there is different.
- **Root cause:** Next.js's `<Link>` sends the click to its client-side router. When the target URL is the same as the current one (`/#projects` → `/#projects`), the router treats it as "nothing to do" and skips the scroll. A plain `<a>` is handled by the browser, which always scrolls to the anchor on click, even when the hash hasn't changed.
- **Fix:** Used a plain `<a>` for links to a section of the page they're on: Contact in the header, and both Hero buttons. Changed `NavLink` to render `<a>` when the `href` contains `#` and `<Link>` otherwise, so "Projects" becomes a `<Link>` once it points to a real `/projects/` page. ESLint's `@next/next/no-html-link-for-pages` rule flags `<a href="/#contact">` because it only checks the path, so I disabled it on those lines with an `eslint-disable-next-line` comment that explains why.
- **Lesson / next time:** `<Link>` is for moving between pages; let the browser handle jumps to a `#section` on the same page. Always test a link twice in a row, and from both the page it's on and other pages. When a lint rule is wrong for one line, disable it for that line only and write the reason, so nobody "fixes" it back.
