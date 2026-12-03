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

export type Offering = {
  title: string;
  body: string;
  /** Typed into WhatsApp when the card is tapped */
  message: string;
  color: BrandColor;
  image: ImageAsset;
};

/** "More ways to play" on the homepage: everything Plei does besides the cutlery. */
export const offerings: Offering[] = [
  {
    title: "DIY bead kits",
    body: "Bead your own cutlery at home.",
    message: "Hi Plei Studio! I'd love to know more about the DIY bead kits.",
    color: "butter",
    image: { src: photos.allTheColors, alt: "A tray compartment full of amber, honey and jade-green beads next to a spoon" },
  },
  {
    title: "Workshops",
    body: "Come bead your own cutlery with us.",
    message: "Hi Plei Studio! I'd love to join a workshop.",
    color: "turquoise",
    image: {
      src: photos.beadTray,
      alt: "Two beaded spoons lying in a tray of sorted beads in blue floral, pink, mint and amber",
    },
  },
  {
    title: "Custom & gifts",
    body: "A set made just for someone special.",
    message: "Hi Plei Studio! I'd like to ask about a custom or gift order.",
    color: "blush",
    image: {
      src: photos.cushionDuo,
      alt: "Two beaded spoons on a cream quilted cushion surrounded by loose beads",
      focus: "50% 45%",
    },
  },
  {
    title: "Pop-ups & events",
    body: "Find us at pop-ups and markets.",
    message: "Hi Plei Studio! Where's your next pop-up?",
    color: "sage",
    image: { src: photos.collectionHandles, alt: "Four colorful beaded cutlery handles side by side on a white table" },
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
    body: "Our DMs are a friendly place.",
    color: "sage" as BrandColor,
  },
];

/** Key editorial images used across the pages. */
/** Home hero: five photos fanned out, left to right. The middle one is the largest. */
export const heroFan: ImageAsset[] = [
  {
    src: photos.beadTray,
    alt: "Two beaded spoons lying in a tray of sorted beads in blue floral, pink, mint and amber",
  },
  {
    src: photos.cushionDuo,
    alt: "Two beaded spoons on a cream quilted cushion surrounded by loose beads",
    focus: "50% 45%",
  },
  {
    src: photos.homeHero,
    alt: "Two beaded spoons, one in pinks and creams and one with a speckled bead and mint green, resting in a small grey bowl",
  },
  {
    src: photos.collectionHero,
    alt: "A beaded spoon, fork, smaller spoon and knife lined up on a white table",
  },
  {
    src: photos.allTheColors,
    alt: "A tray compartment full of amber, honey and jade-green beads next to a spoon",
  },
];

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
