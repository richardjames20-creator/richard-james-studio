# Richard James

A single-page author website for books and film projects. Built with Next.js, TypeScript, and Tailwind CSS.

**Live (Grok Build draft):** https://richard-james-studio.apps.grok.bot  
**Production target:** Vercel + `richardjames.studio`

## Chat → Vercel workflow

Once Origin is connected to a Vercel project (one-time setup below), this is the loop:

1. Ask for changes in this Cursor cloud agent chat
2. The agent commits and pushes to **`main`** on Origin (`richard-james/richard-james-studio`)
3. Vercel auto-deploys production from `main`

No Vercel login needs to be shared with the agent for day-to-day deploys.

### One-time: connect Origin to Vercel

1. Open [vercel.com/new](https://vercel.com/new) on a **Pro or Enterprise** team (Origin is not available on Hobby)
2. Choose **Continue with Origin** and connect the `richard-james` Origin team
3. Import **`richard-james/richard-james-studio`**
4. Confirm Framework Preset is **Next.js**, root directory `.`, then **Deploy**
5. Project → **Settings → Git**: Production Branch = **`main`**
6. Project → **Domains**: buy/add **`richardjames.studio`** (and later `theshrinkingtiger.com` if wanted)

You can also connect Vercel from the Origin repo’s **Apps** tab:  
https://cursor.com/codebase/richard-james/richard-james-studio

## Local development

```bash
npm install
npm run dev
```

## Edit your content

- Copy and listings: `src/data/site.ts`
- Portrait / book art: `public/images/`

`src/proxy.ts` sends `theshrinkingtiger.com` to `/?focus=tiger` on the same deployment.
