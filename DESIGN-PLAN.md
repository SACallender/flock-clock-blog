# DESIGN-PLAN.md — Flock Clock Blog v1

The initial plan for the rebuild. Present, align, build. This is a living document — update it when the design evolves.

## Design philosophy

v1 is **CSS-only**: no photos, no AI images, no SVGs. Typography, color, and texture have to do all the work. The goal is a page that feels like a well-made print zine — warm, substantial, hand-assembled. Not a dashboard. Not a template demo.

Three tricks carry the whole aesthetic:

1. **Lora does the heavy lifting.** Display sizes in 700 weight, tight letter-spacing, generous line-height. Thin serifs kill the warmth — we go bold and substantial.
2. **Warmth via gradient + noise.** A radial cream-to-faint-terracotta background on the homepage hero, plus a subtle SVG noise overlay (~4% opacity) across the whole page. Gives it paper grain. No flat fills anywhere.
3. **Color as a substitute for imagery.** Each food group has an accent color. Post cards use a narrow vertical "chip" in the group's accent color where an image would normally go. It reads as intentional design, not as "we forgot the pictures."

## Visual direction (what replaces photos)

| Slot | What it becomes |
|---|---|
| Homepage hero | Warm radial gradient (cream center → faint terracotta edges), large Lora headline, DM Sans subtitle, barn-red CTA button. A thin barn-red rule separates the hero from the groups below. |
| Group header | Small uppercase tag label in the group accent color, Lora group title, DM Sans tagline. A hairline rule above in the accent color. |
| Post card (in group grid) | Cream card with soft shadow on a subtly-darker cream background. A 6px vertical "chip" on the left edge in the group's accent color. Lora title, DM Sans excerpt, terracotta "Read →" link. No image area. |
| Post hero (post page) | Breadcrumb → small group tag label → Lora title → one-sentence DM Sans deck. No image. Just typography with generous air around it. |
| CTA block | Full-bleed barn-red (`#8B3A3A`) background with cream text. Cream button with barn-red text, min 56px height. Homepage bottom + every post. |
| Affiliate card | Cream card with 1px terracotta border and a subtle inner shadow. Product label, 1-line description, terracotta "See Options on Amazon →" button, amber disclosure line. |

## Layout — homepage

Mobile-first: single column at 375px, 2-col at 768px, 3-col fruits grid at 1024px.

```
┌─────────────────────────────────────┐
│ Header: wordmark (Lora) + tagline   │
├─────────────────────────────────────┤
│                                     │
│   HERO (warm radial gradient)       │
│   "Simple answers for what          │
│    your chickens can (and           │
│    can't) eat."                     │
│   One-line subtitle in DM Sans.     │
│   [ Take the free feed quiz → ]     │
│                                     │
├── thin barn-red rule ───────────────┤
│                                     │
│   [ FRUITS ]  ← small sage tag      │
│   Fruits                            │
│   "What fruits are safe..."         │
│                                     │
│   ┌───┐ ┌───┐ ┌───┐                 │
│   │ T │ │ G │ │ S │   3-col on lg   │
│   └───┘ └───┘ └───┘   2-col on md   │
│   ┌───┐ ┌───┐ ┌───┐   1-col on sm   │
│   │ W │ │ B │ │ A │                 │
│   └───┘ └───┘ └───┘                 │
│                                     │
├── thin barn-red rule ───────────────┤
│                                     │
│   [ GRAINS ]  ← small amber tag     │
│   Grains & Carbs                    │
│   "The truth about bread..."        │
│                                     │
│   ┌───────┐ ┌───────┐               │
│   │ Bread │ │ Rice  │    2-col      │
│   └───────┘ └───────┘               │
│                                     │
├─────────────────────────────────────┤
│                                     │
│   CTA BLOCK (barn-red full bleed)   │
│                                     │
├─────────────────────────────────────┤
│ Footer: Amazon disclosure, links    │
└─────────────────────────────────────┘
```

## Layout — post page

```
┌─────────────────────────────────────┐
│ Header                              │
├─────────────────────────────────────┤
│ Home › Fruits › Tomatoes            │
│                                     │
│ [ FRUITS ]  ← small sage tag        │
│ Can Chickens Eat Tomatoes?          │
│ Yes — ripe ones, skip the green.    │
│                                     │
│ ─────                               │
│                                     │
│ Body: direct answer paragraph       │
│                                     │
│ Why                                 │
│ Short paragraph.                    │
│                                     │
│ Specific tip                        │
│ Short paragraph.                    │
│                                     │
│ ┌─ Affiliate card ──────────────┐   │
│ │ Recommended: Dried Mealworms  │   │
│ │ The treat every hen runs for. │   │
│ │ [ See Options on Amazon → ]   │   │
│ │ Affiliate disclosure line.    │   │
│ └───────────────────────────────┘   │
│                                     │
│ ┌─ CTA block (barn-red) ────────┐   │
│ │ Take the free feed quiz →     │   │
│ └───────────────────────────────┘   │
│                                     │
│ Related posts (2 cards, from        │
│ frontmatter `related`)              │
│                                     │
├─────────────────────────────────────┤
│ Footer                              │
└─────────────────────────────────────┘
```

## Component list

**Layout**
- `Layout.astro` — base HTML, `<head>` (title/meta/OG/canonical), JSON-LD serializer, global CSS import, font loading, Header + Footer wrapper, noise overlay.

**Shared primitives**
- `Header.astro` — minimal nav: wordmark (Lora 700) on the left, "Take the Feed Quiz →" button on the right linking to `feed.flockclock.com`. Sticky-feeling but not fixed. Visible on every page — this is the conversion path, not decoration.
- `Footer.astro` — Amazon Associates disclosure (required), copyright, link to feed.flockclock.com. Small DM Sans.
- `CTABlock.astro` — full-bleed barn-red with cream text and cream button. Used on homepage and every post.
- `AffiliateCard.astro` — props: `productName`, `description`, `searchTerm`. Builds Amazon URL via `lib/amazon.ts`. Bordered cream card.
- `Prose.astro` — wraps post body `<slot />` with markdown typography styles (headings, paragraphs, lists, strong, em, links).

**Homepage-specific**
- `Hero.astro` — radial gradient background, Lora display headline, DM Sans subtitle, primary CTA button.
- `GroupSection.astro` — takes a group key + post list. Renders the group tag label, title, tagline, and a responsive grid of `PostCard`s.
- `PostCard.astro` — takes a post object. Vertical chip (group accent color), Lora title, DM Sans excerpt, terracotta "Read →" link.

**Post-page-specific**
- `Breadcrumb.astro` — Home › [Group] › [Post title].
- `PostHeader.astro` — group tag label, Lora title, DM Sans deck.
- `RelatedPosts.astro` — takes an array of slugs from frontmatter `related`, renders 2 small `PostCard`s.

**Modules (not components)**
- `src/lib/schema.ts` — `buildWebsiteSchema()`, `buildArticleSchema()`, `buildFAQSchema()` returning JSON-LD objects.
- `src/lib/amazon.ts` — `buildAmazonSearchURL(term)` — appends the affiliate tag in exactly one place.
- `src/data/groups.ts` — group key → `{ label, tagline, accent }` definitions.

## Typography scale

| Element | Font | Size (mobile → desktop) | Weight | Line height |
|---|---|---|---|---|
| Display (homepage H1) | Lora | 36px → 52px | 700 | 1.1 |
| H1 (post title) | Lora | 34px → 42px | 700 | 1.15 |
| H2 (group / section) | Lora | 24px → 30px | 700 | 1.2 |
| H3 (in-post: Why / Tip) | Lora | 20px → 22px | 600 | 1.3 |
| Body | DM Sans | 16px → 17px | 400 | 1.7 |
| Small / tag label | DM Sans | 12px → 13px uppercase | 600 | 1.2 (letter-spacing 0.08em) |
| Button | DM Sans | 16px | 600 | — |

Fonts are **self-hosted** via `@fontsource-variable/lora` and `@fontsource-variable/dm-sans`. This avoids the third-party Google Fonts request and the FOUT that makes Lora look thin during load.

## Color tokens

Defined once in `src/styles/global.css` as CSS variables. Every color in the codebase references these — no hex literals in components.

```css
:root {
  --cream: #FFF8F0;
  --cream-shadow: #F5EDE3;
  --terracotta: #C17A50;
  --terracotta-dark: #A5653E;
  --sage: #7A9E7A;
  --sage-light: #B8CCAC;
  --barn-red: #8B3A3A;
  --amber: #D4A843;
  --charcoal: #2D2926;
}
```

## Texture technique

```css
body::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  opacity: 0.04;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence baseFrequency='0.9'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
```

Grain everywhere at ~4% opacity. Fixed position so it doesn't scroll with the content — feels like the paper the page is printed on.

## SEO / JSON-LD implementation

`Layout.astro` accepts props: `title`, `description`, `canonical`, `ogImage?`, `schema?`. Each page passes its own values. `src/lib/schema.ts` has builder helpers so `index.astro` and `[slug].astro` stay tidy.

- **Homepage schema:** `WebSite` + `FAQPage` (aggregated from all posts' `question`/`answer` frontmatter).
- **Post schema:** `Article` + `FAQPage` (single Q/A from frontmatter).
- **Sitemap:** `@astrojs/sitemap` integration in `astro.config.mjs`.
- **robots.txt:** `public/robots.txt` — `User-agent: * / Allow: /` + sitemap URL.

## Out of scope for v1

- No search (8 posts — not needed).
- No tags beyond the two groups.
- No author pages.
- No comments.
- No newsletter signup (the CTA funnel is the feed quiz, not email).
- No dark mode (brand is warm cream; dark mode fights the aesthetic).
- No RSS (can add later; not a launch blocker).
- No `/fruits` or `/grains` index pages (homepage already groups them).
- No site nav beyond wordmark + Feed Quiz CTA button in the header.

Any of those can be added as follow-ups — none are launch blockers.

## Defaults I'm taking unless told otherwise

1. **Wordmark text:** "Flock Clock Learn" in the header (Lora 700). No logo asset exists in the project folder.
2. **Homepage headline:** "Simple answers for what your chickens can (and can't) eat." (Matches keyword strategy.)
3. **Affiliate card copy for v1:** `Recommended: Dried Mealworms` / `The treat every hen actually runs for.` / `See Options on Amazon →` — same card on all 8 posts since all use the same search term.
4. **Post URL structure:** root-level (`/can-chickens-eat-tomatoes`), matching the 8 existing slugs.
5. **Deploy path:** new Vercel project, preview on vercel.app, user approves, then domain cutover.
