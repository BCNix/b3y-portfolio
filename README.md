# biely.dev

My portfolio, built and run like a production site: a static Next.js front end, a small TypeScript API for the contact form, and a domain managed with Terraform. Hosting costs $0/month.

**[Visit biely.dev →](https://biely.dev)**

![Biely Navarette, full-stack developer: "I spent eight years fixing things. Now I build them."](src/app/opengraph-image.png)

## How it works

```mermaid
flowchart LR
  visitor([Visitor]) --> edge["Cloudflare<br/>DNS and HTTPS"]
  edge -->|pages| assets["Static files<br/>Next.js export"]
  edge -->|/api/contact| worker["Worker<br/>TypeScript + Zod"]
  worker -->|check token| turnstile[Turnstile]
  worker -->|send ticket| email["Email to<br/>my inbox"]
```

- **Pages are plain files.** Next.js builds every page ahead of time, so there's no server to run, patch or pay for.
- **Only `/api/*` runs code.** One Cloudflare Worker checks each contact form message and emails it to me.
- **Wrangler owns the app, Terraform owns the domain.** Each setting has one owner, so the two tools never undo each other's work.

## Tech stack

| Part                 | Tools                                            |
| -------------------- | ------------------------------------------------ |
| Front end            | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| API                  | Cloudflare Workers, Zod                          |
| Spam check and email | Cloudflare Turnstile, Email Routing              |
| Infrastructure       | Terraform, Wrangler                              |

## Security

- **The server trusts nothing.** The Worker checks every field with Zod, even though the form already does.
- **Spam check on the server.** Each message needs a Turnstile token, which the Worker verifies with Cloudflare.
- **Requests from other websites are refused.**
- **No email header injection.** Line breaks are removed from names and subjects, and messages are sent as plain text.
- **Security headers on every page,** including a Content Security Policy, plus a year of HSTS and TLS 1.2 or newer.
- **No secrets in this repo.** They live in Cloudflare and my local Keychain.

## Run it locally

You need Node.js 22.19 or newer.

```bash
git clone https://github.com/BCNix/b3y-portfolio.git
cd b3y-portfolio
npm install
npm run dev
```

Open http://localhost:3000. The contact form needs the Worker, so it doesn't send here.

To run the site **with** the contact API, create a `.dev.vars` file containing Cloudflare's public test key:

```
TURNSTILE_SECRET="1x0000000000000000000000000000000AA"
```

```bash
npm run preview
```

Open http://localhost:8787. Emails are printed in the terminal, not sent.

## Project structure

```
infra/             Terraform: www redirect, HTTPS rules, DNSSEC
public/            Images, résumé and security headers
src/
  app/             Pages and routes
  components/      UI, grouped by section
  content/         Debug log
  data/site.ts     All site content in one typed file
  styles/          Design tokens and CSS
worker/            Contact form API
wrangler.jsonc     Cloudflare Worker settings
```

## Debug log

I write down the bugs I hit: the symptom, how I investigated, the root cause and the fix. **[Read the debug log →](src/content/debug-log/portfolio-on-cloudflare.md)**

## What's next

- [ ] GitHub Actions to check and deploy every push
- [ ] Lighthouse results

## Contact

I'm Biely Navarette, a full-stack developer open to remote and hybrid roles. Send me a message at [biely.dev](https://biely.dev/#contact) or find me on [LinkedIn](https://www.linkedin.com/in/bielynavarette).
