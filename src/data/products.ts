import type { BrandColor, Product, ProductDetails, UtensilArt, UtensilType } from "@/lib/types";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PRODUCT DATA — ⚠️ PLACEHOLDER CONTENT
 * ─────────────────────────────────────────────────────────────────────────────
 *  No product names, specifications or photography were provided for Phase 1.
 *  Every entry below is a clearly-flagged placeholder (`isPlaceholder: true`):
 *
 *   • Names are neutral catalogue numbers ("Spoon No. 01"), not real product names.
 *   • Piece types (spoon / fork / teaspoon) follow the beaded cutlery seen in the
 *     brand guideline's social-feed and moodboard imagery.
 *   • `description`, `personality` and all `details` are `null` → the UI shows
 *     "to be confirmed" instead of inventing specifications.
 *   • `tagline` and `note` are mood copy in the Plei voice — review before launch.
 *   • Images have no `src` yet → illustrated placeholders are shown. Add photos to
 *     /public/images/products/<slug>/ and set `src` on each image.
 *
 *  To add or replace a product: edit an entry (or copy one), keep the `slug`
 *  URL-friendly, and set `isPlaceholder: false` once it's real.
 * ─────────────────────────────────────────────────────────────────────────────
 */

const TO_BE_CONFIRMED: ProductDetails = {
  material: null,
  dimensions: null,
  colors: null,
  features: null,
  care: null,
};

type Seed = {
  slug: string;
  index: string;
  type: UtensilType;
  typeLabel: string;
  color: BrandColor;
  beads: BrandColor[];
  seed: number;
  tagline: string;
  note: string;
  featured: boolean;
  lifestyle: "mug" | "plate" | "table" | "gift";
};

const seeds: Seed[] = [
  {
    slug: "spoon-no-01",
    index: "01",
    type: "spoon",
    typeLabel: "Spoon",
    color: "turquoise",
    beads: ["butter", "paper", "blush", "turquoise"],
    seed: 11,
    tagline: "For slow mornings and second cups.",
    note: "breakfast, but make it cute",
    featured: true,
    lifestyle: "mug",
  },
  {
    slug: "fork-no-02",
    index: "02",
    type: "fork",
    typeLabel: "Fork",
    color: "blush",
    beads: ["sage", "paper", "turquoise", "blush"],
    seed: 24,
    tagline: "Dessert first, always.",
    note: "cake o'clock",
    featured: true,
    lifestyle: "plate",
  },
  {
    slug: "teaspoon-no-03",
    index: "03",
    type: "teaspoon",
    typeLabel: "Teaspoon",
    color: "butter",
    beads: ["turquoise", "blush", "leaf", "paper"],
    seed: 37,
    tagline: "Stir, sip, repeat.",
    note: "tea party ready",
    featured: true,
    lifestyle: "gift",
  },
  {
    slug: "spoon-no-04",
    index: "04",
    type: "spoon",
    typeLabel: "Spoon",
    color: "sage",
    beads: ["blush", "butter", "paper", "leaf"],
    seed: 48,
    tagline: "The good spoon, for no reason at all.",
    note: "the good spoon",
    featured: true,
    lifestyle: "table",
  },
  {
    slug: "fork-no-05",
    index: "05",
    type: "fork",
    typeLabel: "Fork",
    color: "oat",
    beads: ["turquoise", "butter", "ink", "blush"],
    seed: 59,
    tagline: "Pasta night's favourite guest.",
    note: "twirl, twirl",
    featured: false,
    lifestyle: "table",
  },
  {
    slug: "teaspoon-no-06",
    index: "06",
    type: "teaspoon",
    typeLabel: "Teaspoon",
    color: "turquoise",
    beads: ["blush", "sage", "butter", "paper"],
    seed: 63,
    tagline: "Tiny, but full of opinions.",
    note: "small but mighty",
    featured: false,
    lifestyle: "mug",
  },
];

function build(s: Seed): Product {
  const utensil: UtensilArt = { type: s.type, beads: s.beads, seed: s.seed };
  const name = `${s.typeLabel} No. ${s.index}`;
  return {
    slug: s.slug,
    index: s.index,
    name,
    type: s.typeLabel,
    isPlaceholder: true,
    featured: s.featured,
    color: s.color,
    tagline: s.tagline,
    note: s.note,
    description: null,
    personality: null,
    details: TO_BE_CONFIRMED,
    images: [
      {
        alt: `${name} — product shot (placeholder illustration)`,
        art: {
          scene: "product",
          bg: s.color,
          utensils: [utensil],
          note: `Product shot: ${name} on a ${s.color} paper backdrop, soft daylight, slight angle.`,
        },
      },
      {
        alt: `${name} — close-up of the beaded handle (placeholder illustration)`,
        art: {
          scene: "closeup",
          bg: s.color === "oat" ? "butter" : "oat",
          utensils: [utensil],
          note: `Macro of the handle details on ${name}.`,
        },
      },
      {
        alt: `${name} in use at the table (placeholder illustration)`,
        art: {
          scene: s.lifestyle,
          bg: s.lifestyle === "plate" ? "blush" : s.lifestyle === "gift" ? "sage" : "oat",
          utensils: [utensil],
          seed: s.seed,
          note: `Lifestyle: ${name} in a real, cozy table moment.`,
        },
      },
      {
        alt: `${name} styled with the rest of the collection (placeholder illustration)`,
        art: {
          scene: "flatlay",
          bg: "paper",
          utensils: [utensil],
          seed: s.seed + 3,
          note: `Editorial flat-lay featuring ${name}.`,
        },
      },
    ],
  };
}

export const products: Product[] = seeds.map(build);

/** Utensil art for every product — used by lifestyle scenes across the site. */
export const collectionUtensils: UtensilArt[] = seeds.map((s) => ({
  type: s.type,
  beads: s.beads,
  seed: s.seed,
}));

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}

export function getRelatedProducts(slug: string, count = 3) {
  const i = products.findIndex((p) => p.slug === slug);
  return [...products.slice(i + 1), ...products.slice(0, Math.max(i, 0))].slice(0, count);
}
