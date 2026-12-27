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
  /** CSS object-position focal point when the frame crops the photo, e.g. "50% 30%". */
  focus?: string;
};

/** A piece from "The cutlery collection" page of the 2026 catalogue. */
export type Product = {
  slug: string;
  /** Name exactly as printed in the catalogue, e.g. "Butter Knife A". */
  name: string;
  /** One plain line saying what the piece is, from what the photo shows. */
  line: string;
  /** The catalogue photo (square). */
  image: ImageAsset;
};

/**
 * How a bead is drawn in the bead builder, seen from the side on the handle.
 *   round · small (round, smaller) · disc (flat rondelle) · ring (thin) ·
 *   tube · oval (long along the handle) · cube
 */
export type BeadShape = "round" | "small" | "disc" | "ring" | "tube" | "oval" | "cube";

export type BeadLook = {
  shape: BeadShape;
  /** Main color. A "mix" set lists several and each bead on the handle takes the next one. */
  colors: string[];
  /** Second color for the pattern. */
  accent?: string;
  /** Plain when left out. */
  pattern?: "swirl" | "speckle" | "stripe" | "ribbed" | "metal" | "mix";
};

/** A bead from "The Bead library" pages of the 2026 catalogue. */
export type Bead = {
  /** Unique key. Usually the code; the catalogue prints BC-2271 twice, so the second is "2271-b". */
  id: string;
  /** Code as printed in the catalogue, e.g. "BC-2461". */
  code: string;
  image: ImageAsset;
  look: BeadLook;
};

export type NavItem = { label: string; href: string };

export type SocialLink = {
  platform: string;
  /** e.g. "@pleistudio" — `null` until confirmed. */
  handle: string | null;
  /** Full profile URL — `null` until confirmed. */
  url: string | null;
};
