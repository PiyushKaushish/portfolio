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
  app/              layout, page, global styles (design tokens live in globals.css)
  content/site.ts   all text, links and numbers
  components/
    sections/       nav, hero, experience, projects, stack, education, contact, footer
    visuals/        trace console, project card visuals, brand icons
    ui/             shadcn/ui button and badge
  lib/              gsap setup, cn() helper
```

Motion respects `prefers-reduced-motion`: everything shows in its final state with no animation.
