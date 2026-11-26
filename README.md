# Plei Studio — Website (Phase 1)

> **Your table, your little world.**
> The public brand website for Plei Studio: a playful, nostalgia-inspired creative clubhouse, introducing its cutlery collection.

Phase 1 is about **brand awareness, storytelling and product discovery**. There is no cart, checkout or backend yet. The structure is ready for e-commerce later.

---

## Run it

Requires Node.js 20.9+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (all pages prerendered)
npm run start      # serve the production build
npm run lint
```

Set the production URL for SEO metadata, the sitemap and social cards:

```bash
# .env.local (or your hosting provider's environment settings)
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Stack

- **Next.js 16** (App Router, Turbopack, Cache Components). Every page is prerendered as static HTML.
- **React 19**, **TypeScript**
- **Tailwind CSS v4**, with brand tokens in `src/styles/globals.css`
- No animation library. Motion is CSS plus one small `IntersectionObserver`.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero, brand intro, featured collection, philosophy, lifestyle gallery, social preview |
| `/collection` | Collection: hero, product grid, collection story, inquiry CTA |
| `/collection/[slug]` | Product detail template (driven by `src/data/products.ts`) |
| `/our-story` | Our Story: beginning, philosophy, the Plei personality, discover CTA |
| `/contact` | Contact: intro, contact details, socials, collaborations |

Also included: a custom 404 page, an error page, `sitemap.xml`, `robots.txt`, a favicon (`src/app/icon.svg`) and an Open Graph image.

## Project structure

```
src/
  app/                 routes, metadata, fonts (fonts.ts), 404/error, sitemap, robots
  components/
    art/               illustrated placeholder "photography" (beaded cutlery scenes)
    brand/             Logo (vector), Doodles, Stickers & Tape, Marquee
    layout/            AnnouncementBar, SiteHeader, MobileNav, SiteFooter, SocialIcon
    media/             Photo (real photo OR placeholder), Polaroid
    motion/            RevealObserver (scroll reveals)
    product/           ProductCard, ProductGallery, ProductDetails
    sections/          HomeHero, BrandIntro, FeaturedCollection, Pillars,
                       LifestyleGallery, SocialPreview, InquiryCTA
    ui/                ButtonLink, SectionHeading, Fillable/PlaceholderCopy
  data/
    site.ts            name, nav, contact details, social links   ← edit me
    products.ts        the collection                              ← edit me
    content.ts         brand copy & editorial images               ← edit me
  lib/                 brand colors, types, helpers
  styles/
    globals.css        design tokens + brand components + motion
    brand-fonts.css    where the official brand fonts plug in      ← edit me
public/brand/          logo SVGs (horizontal + stacked)
```

## Brand system

All values come from the **Plei Studio Brand Guideline v1.0** (`Plei Studio.pdf`).

**Colors** (Tailwind names in brackets):

| Primary | | Support | |
| --- | --- | --- | --- |
| `#000000` | ink (`ink`) | `#CBDDC1` | sage (`sage`) |
| `#FDF9F3` | paper (`paper`) | `#E8CBCB` | blush (`blush`) |
| `#4ECDC4` | turquoise (`turquoise`) | `#FFF298` | butter (`butter`) |
| `#F1EDEA` | oat (`oat`) | `#448221` | leaf (`leaf`) |

`#3EA69F` (`teal`) is the turquoise text tone used for labels in the guideline. It's for decoration and large text only, because it doesn't meet contrast requirements for body copy.

**Typography:**

| Role | Brand font | Used for | Status |
| --- | --- | --- | --- |
| `font-display` | Loisa's Handwriting | expressive headlines, handwritten notes | ⚠️ fallback: *Nanum Pen Script* |
| `font-heading` | AC Real Adult | section titles & sub-headings | ⚠️ fallback: *Shadows Into Light* |
| `font-body` | Lekton | body copy, labels | ✅ loaded from Google Fonts |

**Logo:** vectorised from the guideline artwork (`src/components/brand/logo-paths.ts`, `public/brand/*.svg`). `<Logo boxed />` gives the turquoise lock-up and `<Logo variant="stacked" />` the stacked version.

---

## Replacing placeholder content

Everything that wasn't provided is a **clearly marked placeholder**. Nothing was invented as fact: no product specs, contact details, social URLs or founder story. In the UI, placeholders appear as dashed "fillable" text, *sample* stamps and *photo to come* tags.

### 1. Brand fonts
The licensed files for **Loisa's Handwriting** and **AC Real Adult** weren't supplied.
1. Add the web font files to `public/fonts/` as `loisas-handwriting.woff2` and `ac-real-adult.woff2`.
2. Uncomment the two `@font-face` blocks in `src/styles/brand-fonts.css`.

The font stacks already list these names first, so they take over automatically. Headline sizes may need a small adjustment afterwards.

### 2. Products: `src/data/products.ts`
Six placeholder entries (`Spoon No. 01` … `Teaspoon No. 06`) follow the beaded cutlery shown in the guideline imagery. For each real product:
- set `name`, `type`, `tagline`, `description`, `personality`
- fill in `details` (`material`, `dimensions`, `colors`, `features`, `care`); any field left `null` shows *"to be confirmed"*
- set `isPlaceholder: false`
- keep `slug` URL-friendly, since it becomes `/collection/<slug>`

### 3. Photography
Every image is an `ImageAsset` (`{ src?, alt, art }`). Without `src`, an on-brand illustration is shown, and `art.note` describes the photo to shoot. To use a real photo:
1. Put it in `public/images/...`, e.g. `public/images/products/spoon-no-01/main.jpg`.
2. Set `src: "/images/products/spoon-no-01/main.jpg"` and update `alt`.

The image is then served through `next/image` (AVIF/WebP, responsive sizes). Product images are ordered **main → close-up → in use → styled**. Editorial images live in `src/data/content.ts` (`heroImages`, `moments`, `socialTiles`).

To hide the *photo to come* tags while you're still shooting, set `showPlaceholderTags: false` in `src/data/site.ts`.

### 4. Contact & socials: `src/data/site.ts`
Fill in `contact.email`, `contact.phone`, `contact.location` and each entry in `socials` (`handle`, `url`). The header Instagram icon and the "Follow Plei Studio" buttons switch on automatically once a URL is set.

### 5. Our Story
The origin story wasn't provided. The placeholder lives in `src/app/our-story/page.tsx` (the *"origin story to come"* block in **The beginning**). The brand statement and "Plei as a person" text are quoted directly from the guideline.

### Copy to review before launch
Mood copy written in the Plei voice should be reviewed by the team: product taglines and hover notes, philosophy cards, table rules and section intros.

---

## Motion & accessibility

- **Motion:** hero pieces "drop" in on load, sections reveal once on scroll, doodles draw themselves, cards straighten on hover, and the marquee moves only while you scroll (no constant motion).
- **Reduced motion:** everything respects `prefers-reduced-motion`. Content is never hidden when JavaScript is off.
- **Semantics:** semantic landmarks, a skip link, labelled navigation, `aria-current` on the active page and visible focus styles.
- **Mobile menu:** built on the native `<dialog>` element, so focus is trapped, Esc closes it and the page behind is inert.
- **Product gallery:** thumbnails are buttons with `aria-pressed`.

## Phase 2 notes (e-commerce)

- `Product` in `src/lib/types.ts` is the place to add price, variants and stock.
- "Ask about this piece" CTAs on product pages mark where *Add to cart* would go.
- Pages are static. Dynamic data (inventory, cart) can be streamed in later with `<Suspense>` without giving up the prerendered shell.
