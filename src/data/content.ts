import type { BrandColor, ImageAsset } from "@/lib/types";
import { collectionUtensils as u } from "./products";

/**
 * Editorial content & imagery for the brand pages.
 * Copy marked "from guideline" is quoted from the Plei Studio Brand Guideline v1.0.
 * All imagery is placeholder art until real photography is supplied —
 * set `src` on an image to swap in a photo.
 */

/** From guideline — "Brand identity in a words". */
export const brandStatement =
  "Plei Studio is a playful, nostalgia-inspired creative clubhouse that brings people together through hands-on experiences, self-expression and the joy of making imperfectly beautiful things.";

/** From guideline — "Plei studio as a person". */
export const brandPerson =
  "Someone who collects cute stationery, loves hosting little gatherings, makes handmade gifts for friends, takes random pictures, enjoys trying new hobbies and believes that making mistakes is part of having fun.";

/** From guideline — the person traits, broken into a checklist. */
export const personTraits = [
  "collects cute stationery",
  "loves hosting little gatherings",
  "makes handmade gifts for friends",
  "takes random pictures",
  "enjoys trying new hobbies",
  "believes making mistakes is part of having fun",
];

/** From guideline — "Brand identity in a words". */
export const identityWords = ["playful", "nostalgic", "expressive"];

/** From guideline — moodboard keywords. */
export const moodWords = [
  "scrapbook nostalgia",
  "playful whimsy",
  "eclectic editorial",
  "personal sentimentality",
  "cozy",
  "creative expression",
];

export const marqueeWords = [
  "playful",
  "nostalgic",
  "expressive",
  "cozy",
  "creative",
  "personal",
  "imperfectly beautiful",
];

export type Pillar = {
  title: string;
  kicker: string;
  body: string;
  color: BrandColor;
  doodle: "star" | "heart" | "flower" | "sparkle" | "smile" | "swirl";
};

/** Brand philosophy — written from the guideline's personality & moodboard. */
export const pillars: Pillar[] = [
  {
    title: "Playful expression",
    kicker: "play first",
    body: "Mix it, match it, mismatch it. Your table is a little canvas — set it however makes you smile.",
    color: "turquoise",
    doodle: "sparkle",
  },
  {
    title: "Nostalgia",
    kicker: "old soul",
    body: "Objects that feel like grandma's cutlery drawer, school-lunch tins and birthday tables from long ago.",
    color: "butter",
    doodle: "star",
  },
  {
    title: "Personal sentimentality",
    kicker: "made to be kept",
    body: "The spoon you always reach for. The fork that lives in your bag. Little things that quietly become yours.",
    color: "blush",
    doodle: "heart",
  },
  {
    title: "Imperfect beauty",
    kicker: "wonky is wonderful",
    body: "A little wobble, a little character. Making mistakes is part of having fun — and part of the charm.",
    color: "sage",
    doodle: "flower",
  },
];

/** Shorter set used on the homepage. */
export const homePillars = [
  { ...pillars[0], title: "Play first" },
  { ...pillars[1], title: "A little nostalgic" },
  {
    title: "Everyday moments",
    kicker: "tuesday counts",
    body: "Made for cereal on a Tuesday as much as cake on a Sunday. Ordinary meals deserve a little joy too.",
    color: "blush" as BrandColor,
    doodle: "smile" as const,
  },
  { ...pillars[3], title: "Imperfectly beautiful" },
];

export type Moment = { image: ImageAsset; caption: string };

/** Lifestyle gallery — "moments around the table". */
export const moments: Moment[] = [
  {
    caption: "little gatherings",
    image: {
      alt: "A gingham-covered table set for friends, with beaded cutlery beside each plate (placeholder illustration)",
      art: { scene: "table", bg: "turquoise", utensils: [u[0], u[1], u[3], u[4]], seed: 3, note: "Top-down: friends' table mid-meal, real food, crumbs welcome." },
    },
  },
  {
    caption: "dessert first",
    image: {
      alt: "A slice of cake on a plate with a beaded fork (placeholder illustration)",
      art: { scene: "plate", bg: "blush", utensils: [u[1]], seed: 8, note: "Cake slice on a vintage plate, fork resting, natural light." },
    },
  },
  {
    caption: "the good mug",
    image: {
      alt: "Beaded spoons and forks standing in a striped mug (placeholder illustration)",
      art: { scene: "mug", bg: "butter", utensils: [u[0], u[2], u[5]], seed: 5, note: "Cutlery standing in a mug on the kitchen counter." },
    },
  },
  {
    caption: "wrapped with love",
    image: {
      alt: "A wrapped gift with a beaded teaspoon tucked under the ribbon (placeholder illustration)",
      art: { scene: "gift", bg: "sage", utensils: [u[2]], seed: 12, note: "Gift wrapped in paper & ribbon with a piece tucked in." },
    },
  },
  {
    caption: "the whole gang",
    image: {
      alt: "The cutlery collection laid out side by side (placeholder illustration)",
      art: { scene: "flatlay", bg: "oat", utensils: u, seed: 21, note: "Editorial flat-lay of the full collection." },
    },
  },
];

export type SocialTile = { label: string; image: ImageAsset };

/** Social preview — categories from the guideline's social feed guideline. */
export const socialTiles: SocialTile[] = [
  {
    label: "workshop shots",
    image: { alt: "Making-of: beads and cutlery on a work table (placeholder illustration)", art: { scene: "workshop", bg: "oat", utensils: [u[3]], seed: 4 } },
  },
  {
    label: "kits shots",
    image: { alt: "A tray of colorful beads (placeholder illustration)", art: { scene: "beads", bg: "sage", seed: 9 } },
  },
  {
    label: "sharing experiences",
    image: { alt: "A shared table with plates and cutlery (placeholder illustration)", art: { scene: "table", bg: "blush", utensils: [u[2], u[5], u[0], u[1]], seed: 14 } },
  },
  {
    label: "true colors",
    image: { alt: "Close-up of a colorful beaded handle (placeholder illustration)", art: { scene: "closeup", bg: "butter", utensils: [u[4]], seed: 2 } },
  },
  {
    label: "honesty",
    image: { alt: "Cutlery in a mug, unstyled (placeholder illustration)", art: { scene: "mug", bg: "oat", utensils: [u[3], u[1]], seed: 31 } },
  },
  {
    label: "editorial",
    image: { alt: "A wrapped gift with a beaded spoon (placeholder illustration)", art: { scene: "gift", bg: "turquoise", utensils: [u[0]], seed: 27 } },
  },
];

/** Table rules — playful house rules for the Our Story page. */
export const tableRules = [
  "Use the good spoon on a Tuesday.",
  "Mismatched is a matching set.",
  "Crumbs mean it was good.",
  "Making mistakes is part of the fun.",
];

export const inquiryTopics = [
  {
    title: "Questions about a piece",
    body: "Curious about a spoon, a fork or the whole gang? Ask us anything about the collection.",
    color: "turquoise" as BrandColor,
  },
  {
    title: "Collaborations",
    body: "Brands, cafés, creators and fellow makers — we love building playful things together.",
    color: "butter" as BrandColor,
  },
  {
    title: "Gatherings & experiences",
    body: "Plei is a creative clubhouse at heart. Tell us about the hands-on moment you'd like to make together.",
    color: "blush" as BrandColor,
  },
  {
    title: "Press & just saying hi",
    body: "Writing about little joys at the table? Or just want to say hello? Our inbox is a friendly place.",
    color: "sage" as BrandColor,
  },
];

/** Key editorial images used in page heroes (placeholders until real photos arrive). */
export const heroImages = {
  homeMain: {
    alt: "Beaded spoons and forks standing in a striped mug on a sunny table (placeholder illustration)",
    art: { scene: "mug", bg: "butter", utensils: [u[0], u[1], u[2]], note: "Home hero: cutlery standing in a mug, warm morning light, cozy & real." },
  },
  homeDetail: {
    alt: "Close-up of a colorful beaded spoon handle (placeholder illustration)",
    art: { scene: "closeup", bg: "blush", utensils: [u[0]], note: "Home hero detail: macro of the beaded handle." },
  },
  introA: {
    alt: "A tray of colorful beads, sorted by color (placeholder illustration)",
    art: { scene: "beads", bg: "turquoise", seed: 6, note: "Brand intro: bead tray / kit detail." },
  },
  introB: {
    alt: "Making-of: a spoon being beaded on a work table (placeholder illustration)",
    art: { scene: "workshop", bg: "oat", utensils: [u[3]], seed: 2, note: "Brand intro: hands-on making moment." },
  },
  collection: {
    alt: "The whole Plei Studio cutlery collection laid out side by side (placeholder illustration)",
    art: { scene: "flatlay", bg: "sage", utensils: u, seed: 4, note: "Collection hero: editorial flat-lay of every piece, top-down." },
  },
  storyA: {
    alt: "A table set for friends on a gingham cloth (placeholder illustration)",
    art: { scene: "table", bg: "blush", utensils: [u[1], u[0], u[5], u[3]], seed: 1, note: "Story hero: a little gathering." },
  },
  storyB: {
    alt: "A wrapped handmade gift with a beaded spoon (placeholder illustration)",
    art: { scene: "gift", bg: "butter", utensils: [u[3]], seed: 18, note: "Story: handmade gift for a friend." },
  },
  storyC: {
    alt: "Beads and a spoon in progress on a work table (placeholder illustration)",
    art: { scene: "workshop", bg: "sage", utensils: [u[0]], seed: 15, note: "Story: making things together." },
  },
  contact: {
    alt: "A slice of cake with a beaded fork, ready to share (placeholder illustration)",
    art: { scene: "plate", bg: "turquoise", utensils: [u[1]], seed: 22, note: "Contact: a friendly, shareable table moment." },
  },
} satisfies Record<string, ImageAsset>;
