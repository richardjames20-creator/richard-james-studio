# Richard James Creative

A single-page author website for books and film projects. Built with Next.js, TypeScript, and Tailwind CSS. Ready to deploy on Vercel.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Edit your content

Titles, blurbs, and project status live in:

- `src/data/site.ts`

Portrait and book art live in:

- `public/images/richard-james-portrait.jpg`
- `public/images/shrinking-tiger-art.png`
- `public/images/shrinking-tiger-title.png`
- `public/images/shrinking-tiger-cover.png`

The site is one page: hero portrait, The Shrinking Tiger feature, books list, film list, and contact.

## Domains

Recommended:

| Domain | Use |
| --- | --- |
| **richardjamescreative.com** | Main site |
| **theshrinkingtiger.com** | Same project; scrolls to the book section |

Add both domains in Vercel. `src/proxy.ts` sends the book domain to `/?focus=tiger`.

## Deploy

```bash
npm run build
```

Or import the repo in the [Vercel dashboard](https://vercel.com/new).
