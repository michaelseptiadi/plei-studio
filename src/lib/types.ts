/** Brand palette keys — values live in src/lib/brand.ts and globals.css. */
export type BrandColor = "ink" | "paper" | "turquoise" | "oat" | "sage" | "blush" | "butter" | "leaf";

export type UtensilType = "spoon" | "fork" | "teaspoon";

/** Describes one illustrated utensil used in placeholder artwork. */
export type UtensilArt = {
  type: UtensilType;
  /** Bead colors, used in a seeded pattern down the handle. */
  beads: BrandColor[];
  seed: number;
};

export type SceneKind =
  | "product" // a single piece on a colored backdrop (product shot)
  | "closeup" // macro of the beaded handle
  | "mug" // pieces standing in a mug
  | "plate" // dessert plate with fork, top-down
  | "flatlay" // the collection lined up
  | "table" // a little gathering, top-down
  | "gift" // wrapped present with a spoon tucked in
  | "beads" // bead tray / kit shot
  | "workshop"; // making-of table

/**
 * Placeholder art direction. While a real photo is missing, the site renders an
 * on-brand illustration from this spec. `note` documents the intended photo.
 */
export type ArtSpec = {
  scene: SceneKind;
  bg?: BrandColor;
  utensils?: UtensilArt[];
  seed?: number;
  /** Shot direction for the photographer — the real photo should match this. */
  note?: string;
};

export type ImageAsset = {
  /**
   * Path to the real photo in /public (e.g. "/images/products/spoon-no-01/main.jpg").
   * Leave undefined to show the illustrated placeholder described by `art`.
   */
  src?: string;
  alt: string;
  art: ArtSpec;
};

export type ProductDetails = {
  /** `null` = not provided yet → rendered as "to be confirmed". */
  material: string | null;
  dimensions: string | null;
  colors: string[] | null;
  features: string[] | null;
  care: string[] | null;
};

export type Product = {
  slug: string;
  /** Display number, e.g. "01". */
  index: string;
  name: string;
  /** Kind of piece, e.g. "Spoon". */
  type: string;
  /** True while the entry is placeholder content awaiting real product data. */
  isPlaceholder: boolean;
  featured: boolean;
  /** Card / backdrop color. */
  color: BrandColor;
  /** One playful line shown on cards. */
  tagline: string;
  /** Hand-written note revealed on hover. */
  note: string;
  /** Longer description — `null` until written. */
  description: string | null;
  /** "If this piece were a person…" — `null` until written. */
  personality: string | null;
  details: ProductDetails;
  /** [0] main, [1] close-up, [2+] lifestyle. */
  images: ImageAsset[];
};

export type NavItem = { label: string; href: string };

export type SocialLink = {
  platform: string;
  /** e.g. "@pleistudio" — `null` until confirmed. */
  handle: string | null;
  /** Full profile URL — `null` until confirmed. */
  url: string | null;
};
