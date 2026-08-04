
# Café Roastique — Implementation Plan

A premium coffee, travel and lifestyle brand website. Editorial, cinematic, calm — like a boutique hotel or Kinfolk-style publication, not a café ordering site. Copy from the sitemap is treated as creative direction only; no invented awards, testimonials, quotes, team names, stats, or claims. Placeholder copy will be clearly generic and labelled for later replacement.

---

## 1. Page & Route Architecture (TanStack Start file-based)

```
src/routes/
  __root.tsx                   Shell, nav, footer, site-wide meta
  index.tsx                    Home
  our-story.tsx                Our Story
  coffee.tsx                   Coffee
  brew-bar.tsx                 Brew Bar
  food.tsx                     Food
  community.tsx                Community & Workshops
  project-ne.tsx               Project NE
  journal.tsx                  Journal (list)
  journal.$slug.tsx            Journal Post (detail)
  visit.tsx                    Visit
  contact.tsx                  Contact & Partnerships
  sitemap[.]xml.ts             SEO
```

Each route defines its own `head()` with unique title, description, og:title, og:description. `og:image` only on leaf routes with a hero image. Canonical + og:url self-reference each route (relative paths until a domain is set).

Nav labels: Home · Our Story · Coffee · Brew Bar · Food · Community · Project NE · Journal · Visit · Contact.

---

## 2. Shared Design System

Positioning: editorial, mountain-retreat, warm mineral palette — not the default AI "brown café" cliché.

- Palette (semantic tokens in `src/styles.css`, all `oklch`):
  - `background` — warm off-white / paper (`~oklch(0.97 0.01 80)`)
  - `foreground` — deep espresso ink (`~oklch(0.22 0.02 60)`)
  - `muted` — misty grey-green
  - `accent` — highland moss / forest green
  - `primary` — warm terracotta / roasted amber (used sparingly, for links/CTAs)
  - `card`, `border`, `ring`, chart tokens, sidebar tokens — mapped consistently
  - Dark mode: nightfall mountains — deep charcoal-green base, warm cream foreground
- Typography (loaded via `<link>` in `__root.tsx` head, not `@import` in CSS):
  - Serif display: Fraunces or Cormorant Garamond (headlines, page titles)
  - Sans body: Inter Tight or Söhne-substitute (body, UI)
  - Optional mono accent for metadata (dates, coordinates)
- Scale: generous line-height (1.7 body), wide tracking on small caps, large headline sizes (clamp-based).
- Spacing: airy — sections default to ~py-24/32 on desktop, generous side padding, max content width ~1280px with narrower editorial columns (~680px) for prose.
- Radius: subtle (0.5rem default); buttons and cards restrained, never overly rounded.
- Motion: quiet — fade + subtle translate-y on scroll (Motion for React), no bouncy springs.

No hardcoded color classes anywhere. All colors flow through tokens.

---

## 3. Reusable Components (`src/components/`)

Layout & chrome:
- `SiteHeader` — transparent-over-hero nav, solidifies on scroll; mobile drawer
- `SiteFooter` — address, hours, socials, newsletter, nav columns, fine print
- `Container`, `Section` — spacing + max-width primitives
- `SectionEyebrow`, `SectionHeading`, `EditorialParagraph` — typographic primitives

Editorial building blocks (reused across pages, driven by props/data):
- `CinematicHero` — full-bleed image + serif title + optional subtitle (Home, Our Story, Coffee, Brew Bar, Food, Community, Project NE, Journal, Visit, Contact)
- `EditorialStatement` — large pull statement + supporting paragraph
- `SplitFeature` — image + prose, alternating sides
- `PillarList` — icon/illustration + title + description (Brew methods, Community pillars, Ecosystem manifesto)
- `EditorialProductCard` / `EditorialProductRow` — image, poetic name, one-line notes, subtle link (signature drinks, coffees, food)
- `Timeline` — restrained milestones (Our Story stats)
- `PortraitCard` — b/w portrait + name + role + single sentence (Our Story team, Project NE voices)
- `PullQuote` — magazine-style testimonial, single quote only
- `MasonryGallery` / `CarouselGallery` — cinematic imagery
- `WorldMap` — muted cartographic SVG with hover/click reveals (Home + Contact)
- `BrewMethodCompare` — sophisticated dot-scale comparison (Brew Bar)
- `LocationBlock` — stylized map, address, hours, WhatsApp, directions (Visit + Contact)
- `JournalCard` — oversized featured card
- `WorkshopEntry`, `EventEntry` — editorial list rows with date/time and "Reserve" link
- `NewsletterInline` — email + subscribe
- `ContactForm`, `PartnershipForm` — spacious, minimal forms
- `CTABand` — quiet full-width CTA

All are UI-only, driven by typed props/data — no invented factual content baked in.

---

## 4. Homepage Section Structure

In order, from the sitemap:
1. Cinematic hero — tagline "The Perfect Fusion of Mountains & Coffee"
2. Brand philosophy statement (`EditorialStatement`)
3. Founder journey teaser (`SplitFeature`, desaturated) → links to Our Story
4. Northeast India / Project NE teaser (`SplitFeature`) → links to Project NE
5. Signature beverages (`EditorialProductRow`, 3–4 items) → links to Food/Coffee
6. Coffee Around the World interactive map (`WorldMap`)
7. Brew Bar methods preview (`PillarList`, 5 methods) → links to Brew Bar
8. Food preview (single overhead image + evocative text) → links to Food
9. Community & Workshops preview (`PillarList`, 3 entries) → links to Community
10. Cinematic gallery (`MasonryGallery`)
11. Editorial testimonial — placeholder-only pull quote (no invented attribution)
12. Ecosystem manifesto (Beans, Education, Project NE, B2B, Consultancy, Merchandise)
13. Visit block (`LocationBlock`)
14. Journal + Instagram preview (`JournalCard` x3 + IG grid)
15. Footer

---

## 5. Internal-Page Structure (per sitemap)

Each page reuses the components above. Summary of composition:

- **Our Story**: hero → founding narrative → "Coffee as a Bridge" statement → portrait row (placeholder people, generic roles) → milestone timeline (generic milestones) → sourcing feature → single placeholder pull-quote → CTA to Coffee/Visit.
- **Coffee**: hero → sourcing philosophy → Northeast terroir split → editorial coffee list (data-driven, generic offerings) → roasting philosophy → seasonal selection → farm-to-cup gallery → CTA to Brew Bar.
- **Brew Bar**: narrow hero → philosophy → pour-over ritual "How it works" → per-method editorial rows (V60/Chemex/French Press/AeroPress/Siphon) → comparison chart → water essay → "Express Interest" card.
- **Food**: hero → philosophy → coffee-first pairing 3-step → seasonal menu editorial list → ingredients gallery → head-baker intro (placeholder, generic) → placeholder pull-quote → CTA to Visit.
- **Community & Workshops**: hero → philosophy → 3 pillars → benefits list → workshop journey 4-step → Workshops list → Open Mic list → Events list → community pull-quotes (placeholder) → gallery → CTA.
- **Project NE**: case-study hero → mission → producer profile (placeholder) → seed-to-cup 5-step → Seven Sisters terroir → single-origin spotlight → "Voices from the Field" portrait grid (placeholder people) → community investment section (no invented stats) → photo essay → dual CTA.
- **Journal**: editorial header → magazine list with category tags → pagination.
- **Journal Post**: full-bleed hero → long-form body (drop cap, pull quotes, inline images) → "Continue the Journey" CTA.
- **Visit**: hero → primary location block → "The Space" gallery → "What to Expect" → "Plan Your Visit" cards → private events CTA.
- **Contact & Partnerships**: hero → general contact form → partnership feature → partnership application form → location block → newsletter CTA.

---

## 6. Responsive Behaviour

- Mobile-first Tailwind v4. Breakpoints: `sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`.
- Cinematic heroes: `100svh` on mobile with reduced type scale; full-bleed on desktop.
- Split features stack vertically < `md`; alternate sides ≥ `md`.
- Product/pillar rows: 1 col mobile → 2 col tablet → 3–4 col desktop.
- Masonry: single-column stack on mobile, staggered grid on ≥ `md`.
- Nav: full inline links ≥ `lg`; hamburger drawer < `lg`.
- Prose columns clamp to ~680px regardless of viewport.
- Images use `srcset`/responsive sizing; hero uses `object-cover` + focal-point tuning.
- Touch targets ≥ 44px; forms single-column on mobile.

---

## 7. Animations & Interactions

Using Motion for React, restrained:
- Hero: slow fade-in + subtle scale on load; parallax translate on scroll (respect `prefers-reduced-motion`).
- Section reveal: fade + 12px translate-y on enter viewport, staggered for lists.
- Nav: background/blur fade-in past hero.
- Links/buttons: color and underline transitions ~200ms.
- World map: hover state on regions, click opens tooltip/modal with region story.
- Brew comparison: dot indicators animate in on scroll.
- Gallery: soft crossfade in masonry; carousel with easing, no auto-play.
- Journal cards: image `scale(1.02)` on hover, caption fade.
- All motion honors `prefers-reduced-motion: reduce` (disable transforms, keep opacity).

No 3D/WebGL, no complex gesture systems, no `AnimatePresence`-dependent layout tricks.

---

## 8. Data Structures (TypeScript, local to start; Cloud-ready later)

All content in typed modules under `src/content/` so pages stay presentational. Enables later migration to Lovable Cloud without UI churn.

```ts
// src/content/coffees.ts
export type Coffee = {
  slug: string; name: string; origin: string; region: string;
  elevationMeters: number; process: "Washed" | "Natural" | "Honey" | "Experimental";
  tastingNotes: string[]; roastLevel: "Light" | "Medium" | "Medium-Dark";
  heroImage: string; story: string; seasonal?: boolean;
};

// src/content/journal.ts
export type JournalPost = {
  slug: string; title: string; excerpt: string;
  category: "Origins" | "Brew Guides" | "Community" | "Journeys";
  publishedAt: string; readMinutes: number;
  heroImage: string; author: string; bodyMdx: string; // or structured blocks
};

// src/content/workshops.ts
export type Workshop = {
  slug: string; title: string; description: string;
  durationMinutes: number; recurrence?: string;
  nextDate?: string; image: string; reserveUrl?: string;
};

// src/content/events.ts
export type Event = {
  slug: string; title: string; description: string;
  date: string; type: "Open Mic" | "Special Event" | "Seasonal";
  image: string;
};

// src/content/testimonials.ts  (placeholder-only, generic)
export type Testimonial = { quote: string; attribution: string; context: string };

// src/content/brew-methods.ts
export type BrewMethod = {
  slug: "v60" | "chemex" | "french-press" | "aeropress" | "siphon";
  name: string; body: 1|2|3|4|5; clarity: 1|2|3|4|5;
  brewMinutes: number; ritual: string; profile: string; pairingSlug: string;
};

// src/content/signature-drinks.ts, src/content/food-items.ts, src/content/regions.ts (map)
```

Seed data will be intentionally generic (e.g. "Highland Single Origin", "Signature Pour", "Weekend Workshop") — no invented farms, names, awards, or stats. Everything is labelled as placeholder in comments.

Journal Post initially uses a small in-repo set of MDX-lite / structured blocks; later can move to Lovable Cloud with the same schema.

---

## 9. SEO & Accessibility

SEO:
- Per-route `head()` with unique `title` (<60 chars), `description` (<160 chars), `og:*`, `twitter:card`.
- `og:image` only where a leaf hero exists; never on `__root`.
- JSON-LD:
  - `__root`: `Organization` (name only until real details supplied) + `WebSite`.
  - Journal Post: `Article`.
  - Visit: `CafeOrCoffeeShop` (name + address once confirmed by user; omit unverified fields).
  - Community entries with dates: `Event`.
- `sitemap.xml` route enumerating all public paths + journal posts (relative URLs; `BASE_URL = ""` until a domain is set).
- `public/robots.txt`: `User-agent: * / Allow: /` (no Sitemap directive until domain set).
- Single H1 per page, semantic `<article>`, `<section>`, `<nav>`, `<main>`, `<footer>`.

Accessibility:
- WCAG AA color contrast in both themes; verified against tokens.
- Keyboard-navigable nav, forms, map hotspots, carousels.
- Visible focus rings using `ring` token.
- All imagery has meaningful `alt` (or empty `alt=""` when decorative).
- Forms: `<label>` associations, `aria-describedby` for helper text, error states with `aria-live`.
- Reduced-motion honored globally.
- Skip-to-content link at top of `__root`.
- Semantic buttons vs links (never `<div onClick>` for interactive elements).

---

## 10. Build Order

1. Design tokens + typography + `__root` shell (header, footer, skip link, meta baseline).
2. Home page — end-to-end, exercises every major shared component.
3. Extract & finalize shared components based on Home.
4. Static content pages using shared components: Our Story → Coffee → Brew Bar → Food.
5. Community & Workshops → Project NE (list + narrative pages).
6. Journal list + Journal Post detail (data-driven).
7. Visit → Contact & Partnerships (forms, no backend wiring yet).
8. World map interactive component (Home + Contact).
9. SEO polish: per-route metadata pass, JSON-LD, sitemap route, robots.
10. Accessibility + reduced-motion + responsive audit pass.
11. Placeholder-content sweep: confirm nothing invented; comments flagging replaceable copy.

---

## Sections merged technically (no visual change)

- **`LocationBlock`** is one component used on Home, Visit, and Contact (sitemap lines 15, 93, 104). Same UI, same data source.
- **`SignatureShowcase` / `EditorialProductRow`** is one component driving Home signature drinks, Coffee product list, Food menu, and Project NE origin spotlight (lines 7, 32, 51, 76). Content differs; layout is shared.
- **`PillarList`** drives Home Brew methods, Home Community pillars, Brew Bar methods list, Community pillars, and Ecosystem manifesto (lines 9, 11, 14, 42, 60). Same primitive.
- **`PullQuote`** is one component for every "Testimonial Section" (lines 13, 25, 54, 66) — but each will render placeholder text only; no invented attributions.
- **`SplitFeature`** covers all "Feature Section" split-image/text layouts (lines 4, 6, 10, 21, 24, 30, 31, 33, 34, 44, 49, 75, 78, 95, 96, 102).
- **`HowItWorks`** covers pour-over ritual (Brew Bar), coffee-first pairing (Food), workshop journey (Community), seed-to-cup (Project NE) — same 3–5 step layout primitive (lines 41, 50, 62, 74).
- **`MasonryGallery`** is one primitive for every "Gallery Section" (lines 12, 16, 35, 52, 67, 79, 94).
- **Journal + Instagram preview** on Home is a single composed component using `JournalCard` + a simple `InstagramGrid` (line 16).

No visual experience is merged — only implementation.

---

## What we will NOT invent (per user's instruction)

Placeholders for these will be either generic ("A Workshop Attendee"), left blank with a clear TODO, or omitted from the initial content module until the user provides real content:

- Awards, media endorsements, publications
- Customer, critic, farmer testimonials & attributions
- Named team members or roles beyond generic ("Head Roaster")
- Partnership names, direct-trade specifics
- Impact statistics, reinvestment percentages
- Export achievements, community investments
- Locations, addresses, mountain names, farm names

The address, hours, WhatsApp number, and social handles on Visit/Contact/Footer will be left as clearly-marked placeholders (`ADDRESS_PLACEHOLDER`, `+91 XXXXX XXXXX`) for you to fill in.
