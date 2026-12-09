# Venture Right website

The company website for Venture Right: custom ERP for small and mid-size regulated manufacturers.

Built with [Astro](https://astro.build) as a fully static site (plain HTML and CSS, one small script for the lot-trace animation). It can be hosted free on Vercel or Netlify.

## Editing the words

Almost all copy lives in one file: **`src/data/site.ts`**.

- Anything set to `null` is a **placeholder**. It shows on the site as a yellow, dashed highlight so it can't be missed. Replace `null` with the real text in quotes and the highlight goes away.
- Placeholder still to fill: `contact.bookingUrl` (until it is set, the contact button opens an email). Team photos live in `public/team/`.
- The "Already running in real plants" screens (`screens` in `src/data/site.ts`) are rebuilt from our live ERPs with every name and figure changed. Never paste real data from those systems into this repo.
- Only publish real results from plants you own or operate. No invented clients, testimonials, numbers or certifications.

Section headings and layout are in `src/pages/index.astro`; colours and type are in `src/styles/global.css`.

## Running it on your computer (optional)

Requires Node.js 22 or newer.

```sh
npm install
npm run dev      # live preview at http://localhost:4321
npm run build    # production build into dist/
```

You don't have to run it locally: editing a file on GitHub and committing it is enough once the site is connected to a host (below).

## Deploying

### Vercel (recommended)

1. Sign in at [vercel.com](https://vercel.com) with your GitHub account.
2. **Add New → Project**, pick the `venture-right` repository, and click **Deploy**. Vercel detects Astro automatically; no settings needed.
3. You get a live URL like `venture-right.vercel.app` in about a minute. Every push to `main` redeploys; every pull request gets its own preview link.
4. **Custom domain:** Project → Settings → Domains → add your domain (e.g. `ventureright.com` and `www.ventureright.com`). Vercel shows the DNS records to add at your registrar (GoDaddy, Namecheap, Cloudflare, etc.). HTTPS is set up automatically.
5. Once the domain works, add an environment variable `SITE_URL` = `https://www.yourdomain.com` (Settings → Environment Variables) and redeploy, so search engines get the right canonical address.

### Netlify (alternative)

**Add new site → Import an existing project → GitHub →** pick the repo. Build command `npm run build`, publish directory `dist`. Domains are under **Domain management**.
