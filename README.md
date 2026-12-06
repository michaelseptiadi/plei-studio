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
| `/` | Home: title and a turquoise photo switcher (a photo that moves to the next piece every 5 seconds, numbered thumbnails, a pause button), "Ways to plei" (two menu columns: "Take one home" for spoons, forks and knives; "Make it, gift it, meet us" for kits, workshops, custom & gifts and pop-ups; hovering a row fills it with its color and pops out a tilted photo), the collection as a numbered catalogue row ending in "See all", brand intro, social preview, blush "warning!" banner |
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
    brand/             Logo (vector), Bead dot, round Sticker
    layout/            AnnouncementBar, SiteHeader, MobileNav, SiteFooter, SocialIcon
    media/             Photo (optimised next/image)
    motion/            RevealObserver (scroll reveals)
    product/           ProductCard, ProductGallery, ProductDetails
    sections/          HomeHero (+ HeroSwitcher), WaysToPlei, FeaturedCollection, BrandIntro,
                       SocialPreview, WarningBanner, InquiryCTA
    ui/                ButtonLink, ScrollButtons, SectionHeading, Fillable/PlaceholderCopy
  assets/photos/       Plei Studio photography (originals + crops)
  data/
    photos.ts          imports every photo                         ← edit me
    site.ts            name, nav, contact details, social links   ← edit me
    products.ts        the collection                              ← edit me
    content.ts         brand copy & editorial images               ← edit me
  lib/                 brand colors, types, helpers
  styles/
    globals.css        design tokens + a few shared classes + motion
public/brand/          logo SVGs (horizontal + stacked)
```

## Brand system

Colors come from the **Plei Studio brand color palette**. The logo comes from the **Brand Guideline v1.0** (`Plei Studio.pdf`). Only these eight colors, plus transparency, are used across the site.

**Colors** (Tailwind names in brackets):

| Primary | | Support | |
| --- | --- | --- | --- |
| `#000000` | ink (`ink`) | `#CBDDC1` | sage (`sage`) |
| `#FDF9F3` | paper (`paper`) | `#E8CBCB` | blush (`blush`) |
| `#4ECDC4` | turquoise (`turquoise`) | `#FFF298` | butter (`butter`) |
| `#F1EDEA` | oat (`oat`) | `#448221` | leaf (`leaf`) |

To change a color, edit the `@theme` block in `src/styles/globals.css`. Every component reads from there.

**Typography:**

| Role | Font | Used for |
| --- | --- | --- |
| `font-display` | Homemade Apple | big page titles |
| `font-heading` | Homemade Apple | section titles & sub-headings |
| `font-hand` | Homemade Apple | handwritten captions & notes |
| `font-body` | IBM Plex Mono | body copy, labels, buttons |

Both come from Google Fonts and are self-hosted at build time by `next/font` (`src/app/fonts.ts`), so no font files need to be added. The "PLEI STUDIO" hand-lettering only appears in the logo, which is an SVG.

Homemade Apple quirks to keep in mind when adding text:
- **Tall loops** above and below the line. Give multi-line headings a line-height of about `leading-[1.25]` to `leading-[1.4]`, and small text about `leading-[1.6]`.
- **Swashy capitals** (S, T, Y) swing out to the left, so `.font-display` has a small left inset in `globals.css`. Pills override it with their own padding.
- **Letters ride high** in the line box. The `.highlight` band sits mid-height to match, and pills use even top and bottom padding with a tall line-height (see the word chips in `BrandIntro.tsx`).

**Logo:** vectorised from the guideline artwork (`src/components/brand/logo-paths.ts`, `public/brand/*.svg`). `<Logo boxed />` gives the turquoise lock-up and `<Logo variant="stacked" />` the stacked version.

**Design direction:** playful but uncluttered, led by the photos. The home page follows a clean catalogue layout (big title, rounded photo panels, ink-ruled grid, pill links). The playful layer is a small, fixed set of graphic touches:
- thin ink outlines (`.frame`), like the swatches in the guideline
- handwritten captions
- a highlighter stroke on a few inner-page headings (`.highlight`; set `--hl` to change its color); none on the home page
- a small round bead dot as the single recurring motif (separators, bullets, sticker centers); no sparkle/star shapes
- at most one round sticker per page
- a slim, static black top bar with the announcement in small capitals
- small tilted speech-bubble stickers and "warning!" labels, used sparingly
- product cards framed in each piece's own color

There are no hand-drawn doodles, tape, polaroids or paper textures.

---

## Replacing placeholder content

Everything that wasn't provided is a **clearly marked placeholder**. Nothing was invented as fact: no product names, specs or founder story. In the UI, placeholders appear as dashed "fillable" text and small turquoise *details tbc* labels.

### 1. Products: `src/data/products.ts`
The six pieces in the photos: four spoons (`Spoon No. 01`, `02`, `05`, `06`), `Fork No. 03` and `Knife No. 04`. Their names are neutral catalogue numbers. For each piece:
- set `name`, `type`, `tagline`, `description`, `personality`
- fill in `details` (`material`, `dimensions`, `colors`, `features`, `care`); any field left `null` shows *"to be confirmed"*
- set `isPlaceholder: false`
- keep `slug` URL-friendly, since it becomes `/collection/<slug>`

### 2. Photography
The site uses the four Plei Studio photos (bead tray, cushion, little bowl, table set) and crops of them, stored in `src/assets/photos/`. All of them are imported in `src/data/photos.ts`.

Every image is an `ImageAsset`: `{ src, alt, label?, focus? }`.
- `label` names the image in product galleries.
- `focus` sets the focal point when a frame crops the photo, e.g. `"50% 30%"`.

To add or replace a photo:
1. Put the file in `src/assets/photos/`, e.g. `products/spoon-no-01-main.jpg`.
2. Import it in `src/data/photos.ts`.
3. Use it as `src` in `src/data/products.ts` or `src/data/content.ts`, and write an `alt` that describes the photo.

Static imports give `next/image` the size and a blur-up preview, and it serves AVIF/WebP at responsive sizes. Product images are ordered **main → close-up → in use → styled**. Editorial images live in `src/data/content.ts` (`heroImages`, `offerings`, `socialTiles`).

Several product shots are crops of group photos. Fork No. 03 and Knife No. 04 only appear in the table-set photo, so their product shots also show neighbouring pieces. Individual shots of each piece would make the product pages stronger.

### 3. Contact & socials: `src/data/site.ts`
Contact is by WhatsApp only: `contact.whatsapp` holds the number as displayed, and `whatsappUrl` turns it into a `wa.me` chat link. It's used by the Contact page ("Chat on WhatsApp" button and the first card) and the footer. There is no email or address on the site.

**How the site sells (softly).** There is no shop, cart or price. Interest goes to WhatsApp with a message already typed, e.g. *"Hi Plei Studio! I'm curious about Spoon No. 01."* on each product page's "Ask about this piece" button. On the home page the collection has one "Ask about a piece" button, and each "more ways to Plei" card is itself the link (its message is set in `offerings` in `src/data/content.ts`). Keep it to one button per section rather than one per card. Avoid "buy", "shop now" or "not for sale" wording.

The Instagram (`@plei.studioo`) and TikTok (`@pleistudio`) profiles are set in `socials`. Every profile with a `url` appears in the header icons, the mobile menu, the home "Come play with us" section, the footer, the Contact page cards and the Organization structured data (`sameAs`) in `src/app/layout.tsx`. The first entry is the main one: the "Follow Plei Studio" button and the home photo grid link to it.

### 4. Our Story
The origin story wasn't provided. The placeholder lives in `src/app/our-story/page.tsx` (the *"origin story to come"* block in **The beginning**). The brand statement and "Plei as a person" text are quoted directly from the guideline.

### Copy to review before launch
Mood copy written in the Plei voice should be reviewed by the team: product taglines and hover notes, philosophy cards, table rules and section intros.

**Copy style:** keep it short, a heading plus one line at most per section, but make the key lines say what the product is: everyday spoons, forks and knives with colorful beaded handles. Don't use em dashes (—) anywhere on the site. Use a period, comma or colon instead.

---

## Motion & accessibility

- **Motion:** kept light. Hero content fades in on load and sections fade up once on scroll. Cards and buttons lift on hover, and product cards cross-fade to a close-up with a little note. The home hero moves to the next piece every 5 seconds, with a pause button; it starts paused for reduced motion.
- **Reduced motion:** everything respects `prefers-reduced-motion`. Content is never hidden when JavaScript is off.
- **Semantics:** semantic landmarks, a skip link, labelled navigation, `aria-current` on the active page and visible focus styles.
- **Mobile menu:** built on the native `<dialog>` element, so focus is trapped, Esc closes it and the page behind is inert.
- **Product gallery:** thumbnails are buttons with `aria-pressed`.

## Phase 2 notes (e-commerce)

- `Product` in `src/lib/types.ts` is the place to add price, variants and stock.
- "Ask about this piece" CTAs on product pages mark where *Add to cart* would go.
- Pages are static. Dynamic data (inventory, cart) can be streamed in later with `<Suspense>` without giving up the prerendered shell.
