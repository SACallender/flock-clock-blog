# CLAUDE.md — Flock Clock Blog (learn.flockclock.com)

This file is the operating manual for working on this project. The **spec** lives in [BUILD-CONTEXT.md](BUILD-CONTEXT.md) — read that first for brand kit, voice, content architecture, and quality gates. This file covers **how we work** here. The **current design plan** is in [DESIGN-PLAN.md](DESIGN-PLAN.md) — it's a living document; update it when the design evolves.

## Project at a glance

- **What:** Static content hub for backyard chicken keepers. Hub-and-spoke blog: "Can chickens eat X?" posts grouped by food category. Warm, neighborly, homestead feel — not a SaaS dashboard.
- **Stack:** Astro + Vercel. No database, no CMS, no auth. Markdown content collections.
- **Domain:** learn.flockclock.com — **live and deployed.**
- **Vercel project:** `flock-clock-blog` (susan-callenders-projects). Auto-deploys from `main`.
- **GitHub repo:** `SACallender/flock-clock-blog` (private).
- **Primary CTA destination:** https://feed.flockclock.com (free feed quiz).
- **Affiliate:** Amazon Associates tag `survivalge0e6-20`. Default search term for every current post: `dried mealworms for chickens`.
- **Audience:** Women 30-55, suburban/rural US backyard chicken keepers, reading on their phones.

## Directory layout

```
flock-clock-blog/
├── BUILD-CONTEXT.md     # Spec. Source of truth for brand/voice/content rules.
├── CLAUDE.md            # This file. Operating manual.
├── DESIGN-PLAN.md       # Current design plan (living doc).
├── astro.config.mjs
├── package.json
├── public/
│   └── robots.txt
└── src/
    ├── components/
    │   ├── SharedNav.astro  # Ecosystem nav — matches flockclock.com, "Learn" active
    │   └── ...              # Other reusable .astro components
    ├── content/
    │   └── posts/       # Markdown, one file per post, frontmatter-driven
    ├── data/
    │   └── groups.ts    # Group definitions (label, tagline, accent color)
    ├── layouts/
    │   └── Layout.astro # Base HTML, SEO, JSON-LD
    ├── lib/
    │   ├── schema.ts    # JSON-LD builders
    │   └── amazon.ts    # Affiliate URL builder (single source of tag)
    ├── pages/
    │   ├── index.astro
    │   └── [slug].astro # Root-level post URLs — matches the 8 existing slugs
    └── styles/
        └── global.css   # Tokens, typography, texture, resets
```

## Non-negotiable rules

These come from [BUILD-CONTEXT.md](BUILD-CONTEXT.md) and must never be violated:

1. **No SVG cartoons, no clip art, no flat illustrations.** v1 is CSS-only — warm gradients + subtle noise texture. Photography comes later.
2. **No "FLOCK CLOCK LEARN" stamped on every card.** Site name lives in the header only.
3. **No flat chronological grid.** Posts are displayed grouped (Fruits, Grains & Carbs).
4. **No SaaS/dashboard aesthetic.** This is a homestead blog, not a product page.
5. **No developer-facing copy visible to visitors.** No placeholders, no "Lorem ipsum", no build notes in rendered HTML.
6. **Mobile-first.** Every change must be verified at 375px width before being called done.
7. **Lora headings must render warm and substantial.** Use 600-700 weight. Test actual rendered appearance — do not trust 400.
8. **Body font is DM Sans at 16px minimum with line-height 1.7.**
9. **All colors reference CSS variables** in `src/styles/global.css`. No hex literals in components.
10. **All Amazon URLs go through `src/lib/amazon.ts`.** The affiliate tag appears in exactly one place in the codebase.

## Shared nav

The blog uses the ecosystem-wide `SharedNav.astro` component (identical to the one on flockclock.com). It replaced the old blog-only `Header.astro`.
- Wordmark: "Flock Clock" (Lora 700), links to flockclock.com
- Links: Egg Calculator | Feed Quiz | Learn (hidden on mobile)
- CTA: "Take the Feed Quiz →" (barn red button)
- "Learn" link shows active state (terracotta underline) on this site
- If the nav design changes, update both this site and flockclock.com to keep them in sync

## Voice

Friendly, practical, neighborly. Never clinical, corporate, or lecture-y. Short paragraphs (2-3 sentences), scannable on mobile. The Tomatoes post in [BUILD-CONTEXT.md](BUILD-CONTEXT.md) is the canonical voice sample — when in doubt, reread it.

## Content model

Each post is a Markdown file in `src/content/posts/` with this frontmatter:

```yaml
---
title: "Can Chickens Eat Tomatoes?"
slug: "can-chickens-eat-tomatoes"
group: "fruits"                              # "fruits" | "grains"
excerpt: "Yes — ripe tomatoes are fine as a treat, but skip the green parts."
question: "Can chickens eat tomatoes?"       # used for FAQPage schema
answer: "Yes — ripe tomatoes are fine as a treat. The green parts — leaves, stems, and unripe tomatoes — are part of the nightshade family and should be avoided."
related: ["can-chickens-eat-grapes", "can-chickens-eat-strawberries"]
affiliateSearch: "dried mealworms for chickens"
---
```

Post body structure (fixed, 200-300 words):

1. Direct answer (1-2 sentences)
2. **Why:** short paragraph
3. **Specific tip:** short paragraph

The affiliate card and CTA block are rendered by the post layout, **not written into each markdown body** — that way we update them in one place.

## Group definitions

Groups live in `src/data/groups.ts`. For v1:

| Key | Label | Tagline | Accent |
|---|---|---|---|
| `fruits` | Fruits | "What fruits are safe for your flock — and which ones to skip." | sage `#7A9E7A` |
| `grains` | Grains & Carbs | "The truth about bread, rice, and other carb-heavy treats." | amber `#D4A843` |

To add a group: edit `groups.ts` and set `group:` in new posts' frontmatter. Do not hardcode group metadata in components.

## URL structure

Posts live at the root: `learn.flockclock.com/can-chickens-eat-tomatoes`. This matches the 8 slugs in BUILD-CONTEXT and preserves inbound links from the old site. **Do not** nest under `/posts/` or `/blog/`.

## SEO per page

Every page must have: title tag, unique meta description under 160 chars, canonical URL, OG tags (title/description/image/url/type), JSON-LD schema.

- **Homepage:** WebSite + FAQPage (post questions/answers aggregated from frontmatter).
- **Post page:** Article + FAQPage (single Q/A from frontmatter).
- **Sitemap:** `@astrojs/sitemap` integration — auto-generated.
- **robots.txt:** static file in `public/` allowing all crawlers + sitemap URL.

JSON-LD is built by helpers in `src/lib/schema.ts` and serialized by `Layout.astro`. Individual pages pass props, not raw JSON.

## Deploy

- **Status:** Live at https://learn.flockclock.com.
- **Vercel project:** `flock-clock-blog`. Deploys via `vercel --prod` from this directory.
- **GitHub repo:** `SACallender/flock-clock-blog` (private). Push to `main` to update.
- DNS is configured (CNAME → `cname.vercel-dns.com`). SSL auto-provisioned by Vercel.

## Quality gate

Before calling any change "done" (from BUILD-CONTEXT):

- [ ] Would a real chicken keeper spend 30 seconds on this page?
- [ ] Does every piece of visible text belong? (No placeholders, no build notes, no scaffold copy)
- [ ] Do Lora headings render warm and substantial at actual rendered size?
- [ ] Clear path: landing → post → feed quiz?
- [ ] Looks great at 375px width?
- [ ] Looks like it was made by someone who cares about chickens?

## Commands

```bash
npm install
npm run dev       # local preview, port 4321
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

(These exist after the scaffold is in place.)
