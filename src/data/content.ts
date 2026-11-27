import type { BrandColor, ImageAsset } from "@/lib/types";
import { photos } from "./photos";

/**
 * Editorial content & imagery for the brand pages.
 * Copy marked "from guideline" is quoted from the Plei Studio Brand Guideline v1.0.
 * Photography lives in src/data/photos.ts.
 */

/** From guideline — "Plei studio as a person". */
export const brandPerson =
  "Someone who collects cute stationery, loves hosting little gatherings, makes handmade gifts for friends, takes random pictures, enjoys trying new hobbies and believes that making mistakes is part of having fun.";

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

/** Words for the scrolling band on the homepage. */
export const marqueeWords = ["playful", "nostalgic", "expressive", "cozy", "creative", "personal", "imperfectly beautiful"];

export type Pillar = {
  title: string;
  body: string;
  color: BrandColor;
};

/** Brand philosophy, written from the guideline's personality & moodboard. */
export const pillars: Pillar[] = [
  {
    title: "Playful expression",
    body: "Mix and match pieces at your table.",
    color: "turquoise",
  },
  {
    title: "Nostalgia",
    body: "A nod to grandma's good cutlery.",
    color: "butter",
  },
  {
    title: "Personal sentimentality",
    body: "The spoon you always reach for.",
    color: "blush",
  },
  {
    title: "Imperfect beauty",
    body: "No two handles are quite the same.",
    color: "sage",
  },
];

/** Shorter set used on the homepage. */
export const homePillars = [
  { ...pillars[0], title: "Play first" },
  { ...pillars[1], title: "A little nostalgic" },
  {
    title: "Everyday moments",
    body: "Made to use every day, not saved for guests.",
    color: "blush" as BrandColor,
  },
  { ...pillars[3], title: "Imperfectly beautiful" },
];

export type Moment = { image: ImageAsset; caption: string };

/** Lifestyle gallery: "moments around the table". The first image is the large feature. */
export const moments: Moment[] = [
  {
    caption: "the whole set",
    image: {
      src: photos.tableSet,
      alt: "A beaded spoon, fork, smaller spoon and knife laid side by side on a white table beside a ceramic bowl",
    },
  },
  {
    caption: "a little bowl moment",
    image: {
      src: photos.bowlDuo,
      alt: "Two beaded spoons resting together in a small grey ceramic bowl on a cream quilted cushion",
    },
  },
  {
    caption: "off the bead tray",
    image: {
      src: photos.beadTray,
      alt: "Two beaded spoons lying in a tray of sorted beads in blue floral, pink, mint and amber, beside a pink plate",
    },
  },
  {
    caption: "happy little mess",
    image: {
      src: photos.cushionDuo,
      alt: "Two beaded spoons on a cream quilted cushion surrounded by loose beads",
      focus: "50% 45%",
    },
  },
  {
    caption: "all the colors",
    image: {
      src: photos.allTheColors,
      alt: "A tray compartment full of amber, honey and jade-green beads next to a spoon",
    },
  },
];

export type SocialTile = { label: string; image: ImageAsset };

/** Social preview — categories from the guideline's social feed guideline. */
export const socialTiles: SocialTile[] = [
  {
    label: "workshop shots",
    image: { src: photos.storyBeads, alt: "Blue floral, red and mint beads in a tray beside two beaded spoon handles" },
  },
  {
    label: "kits shots",
    image: { src: photos.kits, alt: "A tray of amber, honey, orange and jade-green beads" },
  },
  {
    label: "sharing experiences",
    image: { src: photos.tableSet, alt: "A beaded cutlery set laid out on a white table", focus: "50% 45%" },
  },
  {
    label: "true colors",
    image: { src: photos.colors, alt: "Pink and lilac beads around an amber-beaded spoon handle" },
  },
  {
    label: "honesty",
    image: { src: photos.storyMess, alt: "Two beaded spoons and loose beads on a cream cushion" },
  },
  {
    label: "editorial",
    image: { src: photos.bowlDuo, alt: "Two beaded spoons in a small grey bowl", focus: "50% 45%" },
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
    body: "Ask us anything about the cutlery.",
    color: "turquoise" as BrandColor,
  },
  {
    title: "Collaborations",
    body: "Brands, cafés and fellow makers.",
    color: "butter" as BrandColor,
  },
  {
    title: "Gatherings & experiences",
    body: "Hands-on moments to make together.",
    color: "blush" as BrandColor,
  },
  {
    title: "Press & just saying hi",
    body: "Our inbox is a friendly place.",
    color: "sage" as BrandColor,
  },
];

/** Key editorial images used across the pages. */
export const heroImages = {
  homeMain: {
    src: photos.homeHero,
    alt: "Two beaded spoons, one in pinks and creams and one with a speckled bead and mint green, resting in a small grey bowl",
  },
  homeDetail: {
    src: photos.homeHeroDetail,
    alt: "Close-up of two beaded spoon handles on a bead tray: one with blue floral and pink beads, one with amber, mint and speckled beads",
  },
  introA: {
    src: photos.introTray,
    alt: "A tray of beads sorted by color with two finished beaded spoons resting in it",
  },
  collection: {
    src: photos.collectionHero,
    alt: "The Plei Studio pieces lined up: a spoon, fork, smaller spoon and knife with colorful beaded handles",
  },
  handles: {
    src: photos.collectionHandles,
    alt: "Four colorful beaded cutlery handles side by side on a white table",
  },
  storyA: {
    src: photos.collectionHero,
    alt: "A beaded spoon, fork, smaller spoon and knife laid out together on a white table",
  },
  storyB: {
    src: photos.storyBeads,
    alt: "Blue floral, red and mint beads in a tray beside two beaded spoon handles",
  },
  storyC: {
    src: photos.storyMess,
    alt: "Two beaded spoons on a cream cushion with loose beads scattered around them",
  },
  contact: {
    src: photos.contact,
    alt: "Two beaded spoons and a handful of loose colorful beads on a cream quilted cushion",
  },
} satisfies Record<string, ImageAsset>;
