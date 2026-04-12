# BUILD-CONTEXT.md — learn.flockclock.com Rebuild

**Property:** Flock Clock  
**Page:** Blog / Content Hub  
**Live URL:** learn.flockclock.com  
**CTA destination:** https://feed.flockclock.com (free feed quiz)  
**Affiliate tag:** Amazon Associates `survivalge0e6-20`  
**Vercel project currently serving this domain:** `dist`  
**Source code:** this folder (`flock-clock-blog/`)

---

## What You're Building

A warm, inviting content hub for backyard chicken keepers. This is NOT a template demo, NOT a developer portfolio, NOT a SaaS landing page. It should feel like a trusted neighbor's kitchen — the kind of site a real chicken keeper would bookmark and come back to.

The audience is primarily women 30-55, suburban/rural US, who keep backyard chickens. They read on their phones. They care about their flock. They're practical, not academic.

---

## Brand Kit

**Colors:**
- Background: `#FFF8F0` (warm cream)
- Background dark: `#F5EDE3` (cream shadow)
- Primary accent: `#C17A50` (terracotta)
- Terracotta dark: `#A5653E`
- Sage: `#7A9E7A`
- Sage light: `#B8CCAC`
- Barn red: `#8B3A3A` (CTA buttons)
- Amber: `#D4A843`
- Charcoal: `#2D2926` (body text)

**Typography:**
- Headings: Lora (serif) — must render with warmth and weight, not thin
- Body: DM Sans — 16px minimum, line-height 1.7
- Numbers: DM Mono or tabular figures if needed

**Voice:**
- Friendly, practical, neighbor-giving-advice energy
- Never clinical, never corporate, never lecture-y
- "Straightforward feeding guidance from people who actually keep chickens"
- Short paragraphs (2-3 sentences), scannable on mobile

---

## Content Architecture: Hub and Spoke

DO NOT display posts as a flat chronological grid. Use grouped sections.

**Current posts (8 total, all in "Fruits" group for now):**

| Post | Slug | Group |
|------|------|-------|
| Can Chickens Eat Tomatoes? | can-chickens-eat-tomatoes | Fruits |
| Can Chickens Eat Grapes? | can-chickens-eat-grapes | Fruits |
| Can Chickens Eat Bread? | can-chickens-eat-bread | Grains |
| Can Chickens Eat Rice? | can-chickens-eat-rice | Grains |
| Can Chickens Eat Strawberries? | can-chickens-eat-strawberries | Fruits |
| Can Chickens Eat Watermelon? | can-chickens-eat-watermelon | Fruits |
| Can Chickens Eat Bananas? | can-chickens-eat-bananas | Fruits |
| Can Chickens Eat Apples? | can-chickens-eat-apples | Fruits |

**Index page layout (by group, not flat list):**

```
[Hero — what this blog is about + CTA to feed quiz]

[Group: Fruits]
"What fruits are safe for your flock — and which ones to skip."
[Post cards: Tomatoes, Grapes, Strawberries, Watermelon, Bananas, Apples]

[Group: Grains & Carbs]  
"The truth about bread, rice, and other carb-heavy treats."
[Post cards: Bread, Rice]

[Bottom CTA: Get a personalized feeding plan → feed quiz]
```

---

## Page Design Standards

### What makes a blog page convert:

1. **Real photography or high-quality AI images** — NOT SVG cartoons, NOT clip art, NOT flat illustrations. If you cannot generate photorealistic images, use warm-toned CSS backgrounds with texture instead. A warm gradient is better than a bad illustration.

2. **No redundant branding on cards** — do NOT put "FLOCK CLOCK LEARN" on every post card. The site name is in the header. Cards show: image/visual, title, 1-2 line excerpt, read link.

3. **Visual hierarchy** — not every card the same size. Feature posts or group headers create visual rhythm. The page guides the eye: hero → first group → posts → CTA.

4. **Trust signals** — source citations, practical expertise signals. "Straightforward feeding guidance from people who actually keep chickens."

5. **Styled CTA blocks** — full-width, high-contrast background (terracotta or barn red), white/cream text, minimum 56px button height. NOT plain text links.

6. **Styled affiliate cards** — subtle bordered card with product name, 1-line description, Amazon button, disclosure text. NOT plain text links.

7. **Internal links** between related posts (see link map below).

### Typography that works:

- Lora headings MUST look warm and substantial. If they render thin, increase weight.
- Test at actual sizes on screen before deploying.
- H1: 36-42px. H2: 24-28px. Body: 16px. Line-height: 1.7.

---

## SEO / AEO Requirements (Every Page)

### On every page:
- Title tag: `[Post Title] | Flock Clock Learn` — under 60 chars
- Meta description: unique, under 160 chars, includes target keyword
- OG tags: og:title, og:description, og:image, og:url, og:type
- Canonical URL

### JSON-LD schema:

**Homepage:** WebSite + FAQPage (post titles as questions, first sentences as answers)

**Each blog post:** FAQPage + Article schema:
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "Can chickens eat tomatoes?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes — ripe tomatoes are fine as a treat. The green parts — leaves, stems, and unripe tomatoes — are part of the nightshade family and should be avoided."
    }
  }]
}
```

---

## Internal Link Map

- Tomatoes → Grapes, Strawberries
- Grapes → Bananas, Apples
- Bread → Rice
- Rice → Bread
- Strawberries → Watermelon, Tomatoes
- Watermelon → Bananas, Strawberries
- Bananas → Apples, Grapes
- Apples → Bananas, Strawberries

---

## CTA Block (appears on every post)

```
Your flock's diet matters more than any single treat.
Get a personalized feeding plan built for your actual hens — 
not generic advice from the internet.

[BUTTON: Take the Free Feed Quiz →]
→ https://feed.flockclock.com

Takes 60 seconds. Totally free.
```

Button: barn red (#8B3A3A) background, cream text, full-width on mobile, min 56px height.

---

## Affiliate Card Template (per post)

```
Recommended: [Product Name]
[1-line description of why this is relevant]

[BUTTON: See Options on Amazon →]
→ https://amazon.com/s?k=[search term]&tag=survivalge0e6-20

Affiliate link — we may earn a small commission.
```

---

## Technical Requirements

- **Framework:** Astro (static site, renders markdown to HTML)
- **Hosting:** Vercel (auto-deploys from GitHub)
- **Mobile-first:** must look great at 375px width
- **No database, no authentication, no CMS**
- **Sitemap:** auto-generated sitemap.xml
- **robots.txt:** allow all crawlers

---

## What NOT To Include

- No build notes, scaffold language, or developer-facing copy visible to visitors
- No "FLOCK CLOCK LEARN" repeated on every card
- No SVG cartoon chickens — if you can't do photorealistic, do warm CSS instead
- No thin/weak font rendering
- No test posts
- No flat chronological grid of identically-styled cards
- No SaaS aesthetic — this is a homestead blog, not a dashboard

---

## Quality Gate (check before deploying)

- [ ] Would a real chicken keeper spend 30 seconds on this page?
- [ ] Does every piece of visible text belong there? (No build notes, no placeholders)
- [ ] Do the fonts render with warmth and weight at actual sizes?
- [ ] Is there a clear path from landing → reading a post → taking the feed quiz?
- [ ] Does the page look like it was made by someone who cares about chickens?
