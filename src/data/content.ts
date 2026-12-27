import type { ImageAsset } from "@/lib/types";
import { photos } from "./photos";

/**
 * Editorial content & imagery for the brand pages.
 * Copy marked "from guideline" is quoted from the Plei Studio Brand Guideline v1.0,
 * copy marked "from catalogue" from PLEI STUDIO_CATALOGUE 2026.
 * Photography lives in src/data/photos.ts.
 */

/** From guideline — "Plei studio as a person". */
export const brandPerson =
  "Someone who collects cute stationery, loves hosting little gatherings, makes handmade gifts for friends, takes random pictures, enjoys trying new hobbies and believes that making mistakes is part of having fun.";

/** From guideline — "Brand identity in a words". */
export const identityWords = ["playful", "nostalgic", "expressive"];

/** From catalogue — the note on every bead library page. */
export const beadNote =
  "Stones and patterned beads have individual variations. Each piece is unique, and the actual bead may differ slightly from the photos.";

export type Pillar = { title: string; body: string };

/** Brand philosophy, written from the guideline's personality & moodboard. */
export const pillars: Pillar[] = [
  { title: "Playful expression", body: "Mix and match pieces at your table." },
  { title: "Nostalgia", body: "A nod to grandma's good cutlery." },
  { title: "Personal sentimentality", body: "The spoon you always reach for." },
  { title: "Imperfect beauty", body: "No two handles are quite the same." },
];

export type Offering = {
  title: string;
  body: string;
  /** Typed into WhatsApp when the tile is tapped */
  message: string;
  image: ImageAsset;
};

/** "More ways to plei" on the homepage: everything Plei does besides the cutlery. */
export const offerings: Offering[] = [
  {
    title: "DIY bead kits",
    body: "Bead your own cutlery at home.",
    message: "Hi Plei Studio! I'd love to know more about the DIY bead kits.",
    image: { src: photos.allTheColors, alt: "A tray compartment full of amber, honey and jade-green beads next to a spoon" },
  },
  {
    title: "Workshops",
    body: "Come bead your own cutlery with us.",
    message: "Hi Plei Studio! I'd love to join a workshop.",
    image: { src: photos.beadTray, alt: "Two beaded spoons lying in a tray of sorted beads in blue floral, pink, mint and amber" },
  },
  {
    title: "Custom & gifts",
    body: "A set made just for someone special.",
    message: "Hi Plei Studio! I'd like to ask about a custom or gift order.",
    image: { src: photos.cushionDuo, alt: "Two beaded spoons on a cream quilted cushion surrounded by loose beads", focus: "50% 45%" },
  },
  {
    title: "Pop-ups & events",
    body: "Find us at pop-ups and markets.",
    message: "Hi Plei Studio! Where's your next pop-up?",
    image: { src: photos.collectionHandles, alt: "Four colorful beaded cutlery handles side by side on a white table" },
  },
];

/** From guideline — the clubhouse line in "Brand identity in a words". */
export const brandIdentity =
  "Plei Studio is a playful, nostalgia-inspired creative clubhouse that brings people together through hands-on experiences, self-expression and the joy of making imperfectly beautiful things.";

/** Table rules — playful house rules for the Our Story page. */
export const tableRules = [
  "Use the good spoon on a Tuesday.",
  "Mismatched is a matching set.",
  "Crumbs mean it was good.",
  "Making mistakes is part of the fun.",
];

export const inquiryTopics = [
  { title: "Questions about a piece", body: "Ask us anything about the cutlery." },
  { title: "Collaborations", body: "Brands, cafés and fellow makers." },
  { title: "Gatherings & experiences", body: "Hands-on moments to make together." },
  { title: "Press & just saying hi", body: "Our DMs are a friendly place." },
];

/** Key editorial images used across the pages. */
export const heroImages = {
  cover: {
    src: photos.catalogue.cover,
    alt: "Two spoons with beaded handles on a steel tray, resting on a Plei Studio card that reads: Growing up doesn't mean outgrowing play",
    focus: "50% 58%",
  },
  intro: {
    src: photos.introTray,
    alt: "A tray of beads sorted by color with two finished beaded spoons resting in it",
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
