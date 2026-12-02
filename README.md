# Piyush Kaushish — Portfolio

My personal site. Built with Next.js 15, Tailwind CSS 4, shadcn/ui and GSAP.

## Edit the content

Every word on the site lives in one file: [`src/content/site.ts`](src/content/site.ts).
Change it there and every section updates. Replace `public/resume.pdf` to update the resume.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in /out
```

## Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import this repo.
2. Keep the defaults (framework: Next.js) and click **Deploy**.

Every push to `main` deploys again on its own.

## Structure

```
src/
  app/              layout, page, global styles (colours and fonts live in globals.css)
  content/site.ts   all text, links, numbers, terminal lines, stack elements
  components/site/
    boot-screen     start-up screen (once per visit, any key skips)
    terminal        the hero terminal and its commands
    command-palette Ctrl/Cmd + K
    experience      git log of jobs, education, research
    request-lab     "send a request" mini-game
    job-queue       Chronos-style worker queue mini-game
    projects, stack, contact, footer
    bots, hud, game wandering bots, bottom bar, achievements
```

Motion respects `prefers-reduced-motion`.
