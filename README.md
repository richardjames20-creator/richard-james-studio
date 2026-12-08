# Richard James Creative

A minimal author website for books and film projects. Built with Next.js, TypeScript, and Tailwind CSS. Ready to deploy on Vercel.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Edit your content

All titles, blurbs, and project status live in one file:

- `src/data/site.ts`

Update books, film projects, email, and brand copy there. The Shrinking Tiger has a dedicated page at `/books/the-shrinking-tiger`.

## Domains (recommended)

WHOIS / RDAP checks on 8 Dec 2026 (Australia/Melbourne) showed these as **available**:

| Domain | Suggested use |
| --- | --- |
| **richardjamescreative.com** | Main author site (recommended) |
| **theshrinkingtiger.com** | Dedicated landing page for the book |
| richardjames.studio | Alternative brand domain |
| richardjames.works | Alternative brand domain |
| richardjamesauthor.com | Clear author-focused option |
| richardjameswrites.com | Writing-focused option |
| richardjamescreative.co | Shorter TLD alternative |
| richardjamescreative.io | Tech-leaning alternative |

**Taken / already in use:** `richardjames.com`, `rjcreative.com`

### Buy + connect on Vercel

1. Buy domains from [Vercel Domains](https://vercel.com/domains), Namecheap, Cloudflare, or Google Domains / Squarespace Domains.
2. Deploy this project to Vercel.
3. In the Vercel project → **Settings → Domains**:
   - Add `richardjamescreative.com` (and `www`) as the primary site.
   - Add `theshrinkingtiger.com` (and `www`) to the **same** project.
4. This app already rewrites `theshrinkingtiger.com` → `/books/the-shrinking-tiger` via `src/proxy.ts`.

Always confirm availability at purchase time — registrations can change quickly.

## Deploy

```bash
npm run build
```

Or push to GitHub/GitLab and import the repo in the [Vercel dashboard](https://vercel.com/new).
