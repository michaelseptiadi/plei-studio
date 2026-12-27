import type { Product } from "@/lib/types";
import { photos } from "./photos";

/**
 * "The cutlery collection" from PLEI STUDIO_CATALOGUE 2026, in catalogue order.
 * Names are as printed. Each photo shows the piece twice: once with a beaded
 * handle and once with the handle bare.
 *
 * To edit: change the entry and keep `slug` URL-friendly (it is the page URL).
 */
const c = photos.catalogue;

export const products: Product[] = [
  {
    slug: "regular-fork",
    name: "Regular Fork",
    line: "A fork with a beaded handle.",
    image: {
      src: c.regularFork,
      alt: "Two Regular Forks in a pale green bowl, one with a handle of amber, turquoise and yellow beads and one with a bare handle",
    },
  },
  {
    slug: "regular-spoon",
    name: "Regular Spoon",
    line: "A spoon with a beaded handle.",
    image: {
      src: c.regularSpoon,
      alt: "Two Regular Spoons on a white platter, one with a handle of olive green, peach, yellow and orange beads and one with a bare handle",
    },
  },
  {
    slug: "butter-knife-a",
    name: "Butter Knife A",
    line: "A butter knife with a serrated blade and a beaded handle.",
    image: {
      src: c.butterKnifeA,
      alt: "Two Butter Knife A pieces with dark serrated blades on a white platter, one with a handle of green, brown and yellow beads and one with a bare handle",
    },
  },
  {
    slug: "butter-knife-b",
    name: "Butter Knife B",
    line: "A butter knife with a rounded blade and a beaded handle.",
    image: {
      src: c.butterKnifeB,
      alt: "Two Butter Knife B pieces with dark rounded blades on a white platter, one with a handle of white, pale blue and green beads and one with a bare handle",
    },
  },
  {
    slug: "tea-spoon",
    name: "Tea Spoon",
    line: "A tea spoon with a beaded handle.",
    image: {
      src: c.teaSpoon,
      alt: "Two Tea Spoons on a flower-painted plate beside a little orange teapot, one with a handle of pink and cream beads",
    },
  },
  {
    slug: "sugar-spoon",
    name: "Sugar Spoon",
    line: "A sugar spoon with a round bowl and a beaded handle.",
    image: {
      src: c.sugarSpoon,
      alt: "Two round Sugar Spoons on a flower-painted plate, one with a handle of blue floral, yellow and green beads and one with a bare handle",
    },
  },
  {
    slug: "beer-opener",
    name: "Beer Opener",
    line: "A bottle opener with a beaded handle.",
    image: {
      src: c.beerOpener,
      alt: "Two Beer Openers on a white platter, one with a handle of brown, green and amber beads and one with a bare handle",
    },
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(slug: string, count = 3) {
  const i = products.findIndex((p) => p.slug === slug);
  return [...products.slice(i + 1), ...products.slice(0, Math.max(i, 0))].slice(0, count);
}
