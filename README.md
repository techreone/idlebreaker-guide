# Idle Breaker Guide

English guide site for **Idle Breaker**, the free-to-play zombie survival game from Estoty and QubicGames.

Live at [idlebreaker-guide.wiki](https://idlebreaker-guide.wiki).

## Stack

- Next.js 15 static export
- MDX guides in `content/idle-breaker/posts`
- Pagefind search
- Article, VideoGame and FAQPage JSON-LD
- Cloudflare Workers static assets

## Local development

```bash
npm install
npm run dev
```

## Content checks

```bash
python scripts/lint-guides.py --fast --game idle-breaker
node scripts/check-frontmatter.mjs
node scripts/check-v2-links.mjs
node scripts/check-humanize.mjs --strict
npm run build
```

`npm run build` regenerates the sitemap, feed and robots file before the static export.

## Deploy

```bash
npm run build
npx wrangler deploy
```

The Worker serves the static export from `out/` and redirects `www.idlebreaker-guide.wiki` to the apex domain. Pushes to `main` deploy through GitHub Actions.
