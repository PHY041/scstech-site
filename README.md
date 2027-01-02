# www.scsbelt.com — SCS Technology (Tianjin) website source

Bilingual static site for SCS TECHNOLOGY (TIANJIN) CO., LTD. / 星华兴科技（天津）有限公司.
English at `/`, Simplified Chinese at `/zh/`. Astro (static output), GSAP + ScrollTrigger, Lenis.

**This repository is the only source of the live site.** Every merge to `main` builds and publishes automatically.

## How a change goes live

1. Open a pull request against `main` (people, or the Canlah SEO GEO Agent).
2. GitHub Actions runs **Site build** on the PR: `npm ci`, `npm run build`, `npm run check:copy`. A red check means the change would break the site; `main` is protected and will not accept the merge.
   Cloudflare Pages (project `scsbelt-preview`, previews only) builds the PR too and comments a preview link (`https://<hash>.scsbelt-preview.pages.dev`). Check the change there before merging. Previews are `noindex` and their enquiry form does not send.
3. Merge. The same workflow builds again and deploys:
   - **www.scsbelt.com** — Cloudflare Pages project `scsbelt` (≈2 minutes; the job checks that the home, /zh/ and /products/ pages answer 200).
   - **phy041.github.io/scstech-site/** — backup copy for visitors in mainland China (same content, built with base `/scstech-site/`).
4. Nothing else to do. There is no manual upload step any more.

Workflow file: `.github/workflows/deploy.yml`. The Cloudflare credentials live in the `production` environment (deploys from `main` only); pull-request builds get no secrets.

## Run locally

```bash
npm ci
npm run dev          # http://localhost:4321 with hot reload
npm run build        # writes dist/ (static HTML)
npm run check:copy   # scans dist/ for banned claims (best / leading / 最好 / 第一 …), names of other suppliers and HTML code shown as text
```

## Hosting files

- `public/_redirects` — old scstech.com.cn URLs (`/cn/`, `*.jsp`) → new pages.
- `public/_headers` — cache and security headers.
- `functions/_middleware.js` — bare `scsbelt.com` → `www`, `col.jsp?id=` redirects, `noindex` on `*.pages.dev`.
- `public/_astro/` keeps hashed assets from earlier builds so pages cached in browsers / WeChat never lose their styles.

## Enquiry form

The quote form POSTs to `https://lead.scsbelt.com/submit` (a separate Cloudflare Worker run by Canlah). The recipient address is a Worker secret and is not in this repository.

## Media

Everything published lives in `public/media/` and is listed in `src/data/media.json`; both are written by
`npm run media` (`scripts/build-media.mjs`). Add a key to the lists in that script, run it, then use it:

```astro
<Img k="client-pp-roll-shaft" alt="…" ratio="4/5" grade />      <!-- AVIF + WebP srcset -->
<Vid k="ai-loop-belt-run" alt="…" bg hero />                      <!-- poster <img> + lazy WebM/MP4 -->
```

- Videos never carry a `src` in the HTML: `src/scripts/media.ts` attaches WebM/MP4 (1280 below 1100 px, else 1920) when a
  video scrolls into view (heroes after load + idle), pauses it off-screen, and keeps the poster under reduced motion / Save-Data.
  Every loop has a pause button.
- Page hero media: `src/data/hero.json`. Extra media blocks inside product pages: `src/data/extras.ts`.
- `/credits/` is generated from `media.json` + `src/data/credits.ts`; add a credit entry for every new stock item.

## Where to change things

| What | File |
|---|---|
| Email, phones, WeChat ID, WhatsApp link, ICP number, form endpoint | `src/config/site.ts` |
| Page copy, titles, descriptions, FAQs (both languages); which fields take HTML: comment in `src/lib/types.ts` | `src/data/pages/*.ts` |
| Buying guides (articles at `/guides/`): one `PageDef` per article, added to `GUIDES`; rules are in the file header | `src/data/pages/guides.ts` |
| Home-page blocks (product lines, explainer, tiers band, workshop …) | `src/data/pages/homeBlocks.ts` |
| Product tiles (hubs, related products) | `src/data/cards.ts` |
| Navigation labels, UI strings, quote form product list | `src/lib/i18n.ts` |
| Tokens (colour, type, spacing) | `src/styles/global.css` `:root` |
| Chrome, forms, tables, diagram | `src/styles/ui.css` · home chapters `home.css` · interior pages `pages.css` |
| Motion (smooth scroll, pin, reveals, strips) | `src/scripts/motion.ts` (loaded after idle, never under reduced motion) |

## Fonts

`public/fonts/archivo-latin.woff2` (+ `-latin-ext`): Archivo variable, wght 400–800, wdth 62–125 (fontsource source,
instanced with fontTools). `instrument-serif-italic.woff2`: one emphasis per heading, English only. Chinese uses system
fonts (PingFang SC / HarmonyOS Sans SC / Noto Sans SC / Microsoft YaHei); nothing loads from Google or public CDNs.

## SEO

Canonicals, hreflang (en, zh-CN, x-default), JSON-LD (Organization,
WebSite, BreadcrumbList, Product, Article, FAQPage), `/sitemap.xml`, `/robots.txt`, `/llms.txt`. Share images: `public/media/og/<page>.jpg`.

## Facts policy

Only facts SCS has confirmed appear; no invented numbers, certifications or customers. Industry figures are worded as industry practice with the source named.
Images marked "Illustration" are AI-generated and never captioned as SCS's plant, stock, shipments or customers; stock footage
is captioned in generic terms.
