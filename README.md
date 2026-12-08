# Richard James

A single-page author website for books and film projects. Built with Next.js, TypeScript, and Tailwind CSS.

**Live (Grok Build draft):** https://richard-james-studio.apps.grok.bot  
**Production target:** Vercel + `richardjames.studio`

## Chat → GitHub → Vercel workflow

Same pattern as your other sites: **GitHub repo → Import Git Repository in Vercel**.

1. Ask for changes in this Cursor cloud agent chat
2. The agent commits and pushes to **`main`** on GitHub
3. Vercel auto-deploys production from `main`

### One-time setup

1. Create an empty **private** GitHub repo: `richardjames20-creator/richard-james-studio`  
   (no README / .gitignore / license — leave it empty)
2. Tell the agent the repo is ready so it can push `main`
3. Open [vercel.com/new](https://vercel.com/new) → **Import Git Repository** → pick that GitHub repo
4. Framework: **Next.js** → **Deploy**
5. Domains → buy/add **`richardjames.studio`** (and later `theshrinkingtiger.com` if wanted)

Source of truth for deploys: **GitHub `main`**.

## Local development

```bash
npm install
npm run dev
```

## Edit your content

- Copy and listings: `src/data/site.ts`
- Portrait / book art: `public/images/`

`src/proxy.ts` sends `theshrinkingtiger.com` to `/?focus=tiger` on the same deployment.
