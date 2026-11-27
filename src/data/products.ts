import type { ImageAsset, Product, ProductDetails } from "@/lib/types";
import { photos } from "./photos";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PRODUCT DATA
 * ─────────────────────────────────────────────────────────────────────────────
 *  Six real pieces, as shown in the Plei Studio photography: four spoons, a
 *  fork and a knife with beaded handles.
 *
 *  ⚠️ Still to be supplied by the Plei team (flagged with `isPlaceholder: true`):
 *   • Product names: "Spoon No. 01" etc. are neutral catalogue numbers.
 *   • `description`, `personality` and all `details` are `null`, so the UI shows
 *     "to be confirmed" instead of inventing specifications. Until a
 *     `description` is written, the product page shows a one-line summary
 *     built from `type` and `beads` (what's visible in the photos).
 *   • `tagline` and `note` are mood copy written from the photos. Review them
 *     before launch.
 *
 *  To edit: change the entry, keep `slug` URL-friendly, and set
 *  `isPlaceholder: false` once the name and details are final.
 * ─────────────────────────────────────────────────────────────────────────────
 */

const TO_BE_CONFIRMED: ProductDetails = {
  material: null,
  dimensions: null,
  colors: null,
  features: null,
  care: null,
};

// Shared lifestyle photos that several pieces appear in.
const inBowl: ImageAsset = {
  src: photos.bowlDuo,
  alt: "Two beaded spoons, No. 01 and No. 02, resting in a small grey ceramic bowl on a cream quilted cushion",
  label: "In a little bowl",
};
const onCushion: ImageAsset = {
  src: photos.cushionDuo,
  alt: "Spoon No. 01 and Spoon No. 02 lying on a cream quilted cushion with loose colorful beads",
  label: "Resting with friends",
};
const withTheSet: ImageAsset = {
  src: photos.tableSet,
  alt: "A beaded spoon, fork, smaller spoon and knife laid side by side on a white table beside a ceramic bowl",
  label: "With the set",
};
const onBeadTray: ImageAsset = {
  src: photos.beadTray,
  alt: "Spoon No. 05 and Spoon No. 06 resting in a tray of sorted blue floral, pink, mint and amber beads beside a pink plate",
  label: "On the bead tray",
};

type Entry = Omit<Product, "isPlaceholder" | "description" | "personality" | "details" | "name">;

const entries: Entry[] = [
  {
    slug: "spoon-no-01",
    index: "01",
    type: "Spoon",
    featured: true,
    color: "sage",
    tagline: "Speckled, minty and a little bit extra.",
    note: "the speckled one",
    beads: "speckled, amber, mint green, cream and pink beads",
    images: [
      {
        src: photos.products.spoon01Main,
        alt: "Spoon No. 01: a spoon whose handle is stacked with a speckled bead, amber, mint green, cream and pink beads, resting on a cream cushion beside loose beads",
        label: "Product shot",
      },
      {
        src: photos.products.spoon01Closeup,
        alt: "Close-up of Spoon No. 01's beaded handle: speckled, amber, mint green, cream and pink beads under a silver ball end",
        label: "Close-up of the handle",
      },
      inBowl,
      withTheSet,
    ],
  },
  {
    slug: "spoon-no-02",
    index: "02",
    type: "Spoon",
    featured: true,
    color: "blush",
    tagline: "Soft pinks and creamy swirls, like strawberry milk.",
    note: "strawberry milk vibes",
    beads: "pink, cream-marbled and peach beads",
    images: [
      {
        src: photos.products.spoon02Main,
        alt: "Spoon No. 02: a spoon with pink, cream-marbled and peach beads on its handle, lying on a cream cushion",
        label: "Product shot",
      },
      {
        src: photos.products.spoon02Closeup,
        alt: "Close-up of Spoon No. 02's handle: a pink glass bead, cream marbled bead, peach bead and pink ceramic tube",
        label: "Close-up of the handle",
      },
      inBowl,
      onCushion,
    ],
  },
  {
    slug: "fork-no-03",
    index: "03",
    type: "Fork",
    featured: true,
    color: "turquoise",
    tagline: "Olive and turquoise, made for pasta night.",
    note: "twirl, twirl",
    beads: "olive green, turquoise and cream beads",
    images: [
      {
        src: photos.products.fork03Main,
        alt: "Fork No. 03: a fork with olive green, turquoise and cream beads between ornate silver ends, laid with the rest of the set",
        label: "Product shot",
      },
      {
        src: photos.products.fork03Closeup,
        alt: "Close-up of Fork No. 03's handle with olive green and turquoise beads, next to its beaded neighbours",
        label: "Close-up of the handle",
      },
      withTheSet,
    ],
  },
  {
    slug: "knife-no-04",
    index: "04",
    type: "Knife",
    featured: false,
    color: "butter",
    tagline: "For toast, butter and big opinions.",
    note: "toast o'clock",
    beads: "mint, olive green, red and cream beads",
    images: [
      {
        src: photos.products.knife04Main,
        alt: "Knife No. 04: a serrated knife with mint, olive green glass, red and cream beads between ornate silver ends",
        label: "Product shot",
      },
      {
        src: photos.products.knife04Closeup,
        alt: "Close-up of Knife No. 04's handle: amber, mint, olive green glass, red and cream beads",
        label: "Close-up of the handle",
      },
      withTheSet,
    ],
  },
  {
    slug: "spoon-no-05",
    index: "05",
    type: "Spoon",
    featured: true,
    color: "turquoise",
    tagline: "Blue florals that feel like grandma's teacups.",
    note: "grandma's teacups",
    beads: "blue-and-white floral and pink beads",
    images: [
      {
        src: photos.products.spoon05Main,
        alt: "Spoon No. 05: a spoon with blue-and-white floral beads and pink ceramic tubes, resting in a tray of sorted beads",
        label: "Product shot",
      },
      {
        src: photos.products.spoon05Closeup,
        alt: "Close-up of Spoon No. 05's handle: blue-and-white floral porcelain beads alternating with pink tubes",
        label: "Close-up of the handle",
      },
      onBeadTray,
    ],
  },
  {
    slug: "spoon-no-06",
    index: "06",
    type: "Spoon",
    featured: false,
    color: "butter",
    tagline: "Warm amber with a sweet pink finish.",
    note: "honey & jam",
    beads: "amber, mint, speckled and pink beads",
    images: [
      {
        src: photos.products.spoon06Main,
        alt: "Spoon No. 06: a spoon with an amber marbled bead, mint, speckled and pink beads, resting in a tray of pink and lilac beads",
        label: "Product shot",
      },
      {
        src: photos.products.spoon06Closeup,
        alt: "Close-up of Spoon No. 06's handle: mint, amber marbled, speckled and pink marbled beads",
        label: "Close-up of the handle",
      },
      onBeadTray,
    ],
  },
];

export const products: Product[] = entries.map((e) => ({
  ...e,
  name: `${e.type} No. ${e.index}`, // PLACEHOLDER name
  isPlaceholder: true,
  description: null,
  personality: null,
  details: TO_BE_CONFIRMED,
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
