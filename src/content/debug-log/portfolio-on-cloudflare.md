# Debug Log

## 2026-11-30: Build makes no `out/` folder without static export

- **Symptom:** `npm run build` created `.next/` but no `out/` folder.
- **Investigation:** Compared builds with and without `output: "export"` in `next.config.ts`.
- **Root cause:** By default, Next.js builds an app that needs a Node.js server. Only `output: "export"` writes plain HTML files.
- **Fix:** Kept `output: "export"`.
- **Lesson / next time:** Static hosting needs files, not a server. Check the build output folder first.

## 2026-11-30: Removing a required field fails the type check (deliberate break)

- **Symptom:** `npx tsc --noEmit` failed after I removed `summary` from a project.
- **Investigation:** Error TS2741 named the missing field and pointed to the line in `src/data/site.ts`.
- **Root cause:** The list is typed as `Project[]`, and `summary` is a required field in `Project`.
- **Fix:** Added `summary` back, and the check passed.
- **Lesson / next time:** TypeScript catches missing content before a visitor sees a broken page. `npm run build` runs the same check.

## 2026-12-01: Passing the wrong prop type fails the type check (deliberate break)

- **Symptom:** `npx tsc --noEmit` failed after I passed `project.title` to a component instead of `project`.
- **Investigation:** Error TS2322 said a `string` can't be used as a `Project`.
- **Root cause:** The component's `project` prop must be a full `Project` object, not one of its fields.
- **Fix:** Passed the full `project` object again.
- **Lesson / next time:** Prop types are a contract between components. If I change `Project`, TypeScript shows me every place to update.

## 2026-12-02: Dynamic route without `generateStaticParams` fails the build (deliberate break)

- **Symptom:** `npm run build` failed on the `/projects/[slug]` page.
- **Investigation:** The error said the page was missing `generateStaticParams()`, which a static export needs.
- **Root cause:** A static site has no server to create pages on demand, so Next.js must know every project's address at build time.
- **Fix:** Restored `generateStaticParams`, which lists every project. The build then created the project page.
- **Lesson / next time:** A static export needs every page listed at build time. A new project only goes live after a rebuild.

## 2026-12-08: The largest image on the first screen loaded late

- **Symptom:** The console warned that `wash-green.webp` was the Largest Contentful Paint (LCP) element and should load eagerly.
- **Investigation:** I expected the portrait to be the LCP element. I compared their sizes, and the wash behind it covers slightly more of the screen.
- **Root cause:** Chrome picks the LCP element by size, not importance. `next/image` loads images lazily by default, so the largest one started late.
- **Fix:** Added `loading="eager"` to the wash and kept `preload` on the portrait only. The warning was gone after a reload.
- **Lesson / next time:** Never lazy-load images on the first screen. Check which element is the LCP instead of guessing.

## 2026-12-17: Clicking a section link twice doesn't scroll back

- **Symptom:** "See my work" scrolled to Projects the first time. After I scrolled away and clicked it again, nothing happened.
- **Investigation:** A plain `<a>` worked every time. `<Link>` only worked when the URL was different.
- **Root cause:** When the URL already ends in `/#projects`, Next.js's `<Link>` sees nothing to change and skips the scroll. The browser always scrolls for a plain `<a>`.
- **Fix:** Used `<a>` for links to a section and `<Link>` for links to a page. I turned off one lint rule on those lines and noted why.
- **Lesson / next time:** Use `<Link>` between pages and `<a>` within a page. Always test a link twice in a row.

## 2026-12-28: Wrangler deploy failed because it used my Terraform token

- **Symptom:** `npm run deploy` failed with `Authentication error [code: 10000]`, but it had worked earlier that day.
- **Investigation:** Wrangler's output said it was using an API token from an environment variable. I had exported one for Terraform in the same terminal.
- **Root cause:** Terraform and Wrangler both read `CLOUDFLARE_API_TOKEN`. The Terraform token can only edit domain settings, so Cloudflare refused the deploy.
- **Fix:** Ran `unset CLOUDFLARE_API_TOKEN` and added an `npm run infra` script that loads the token for one Terraform command only.
- **Lesson / next time:** Don't leave tokens exported in a terminal. Another tool may read the same variable.

## 2026-12-28: The new domain was live but wouldn't open on my network

- **Symptom:** After connecting `biely.dev`, the deploy succeeded but the site wouldn't open at home.
- **Investigation:** Public DNS servers (1.1.1.1 and 8.8.8.8) returned an address. My router didn't.
- **Root cause:** The domain was looked up before it had an address, and my router cached the "no address" answer.
- **Fix:** Waited for the cached answer to expire. The site then opened with no changes.
- **Lesson / next time:** Compare public DNS with your own network before changing any config. "Not found" answers are cached too.

## 2026-12-28: My CSP blocked a script I never added

- **Symptom:** On `biely.dev`, the console showed a CSP error for a script from `static.cloudflareinsights.com`.
- **Investigation:** The script wasn't in my build or on the `workers.dev` address, only on `biely.dev`.
- **Root cause:** Cloudflare Web Analytics adds its script to pages on the domain automatically, and my CSP only allowed my own scripts and Turnstile.
- **Fix:** Chose to keep the analytics and added that address to `script-src` in `public/_headers`.
- **Lesson / next time:** Test on the real domain, not just the preview. A host can change your pages after you deploy them.
