import type { StaticImageData } from "next/image";

/** Brand palette keys — values live in src/lib/brand.ts and globals.css. */
export type BrandColor = "ink" | "paper" | "turquoise" | "oat" | "sage" | "blush" | "butter" | "leaf";

export type ImageAsset = {
  /**
   * The photo: a static import from src/assets/photos (preferred — gives the
   * size and a blur-up placeholder automatically) or a path inside /public.
   * If missing, a neutral "photo to come" frame is shown.
   */
  src?: StaticImageData | string;
  alt: string;
  /** Short label for galleries, e.g. "Close-up of the handle". */
  label?: string;
  /** CSS object-position focal point when the frame crops the photo, e.g. "50% 30%". */
  focus?: string;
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
  /** Short handwritten note that pops up on hover. */
  note: string;
  /** The beads on the handle, as seen in the photos, e.g. "pink, cream-marbled and peach beads". */
  beads: string;
  /** Longer description — `null` until written. */
  description: string | null;
  /** "If this piece were a person…" — `null` until written. */
  personality: string | null;
  details: ProductDetails;
  /** [0] main, [1] close-up, [2+] the piece in use / styled. */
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
