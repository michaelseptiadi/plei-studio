import type { BrandColor } from "./types";

/**
 * Tailwind background classes per brand color (kept literal so Tailwind can see them).
 * The color values themselves live in src/styles/globals.css (@theme).
 */
export const BG_CLASS: Record<BrandColor, string> = {
  ink: "bg-ink",
  paper: "bg-paper",
  turquoise: "bg-turquoise",
  oat: "bg-oat",
  sage: "bg-sage",
  blush: "bg-blush",
  butter: "bg-butter",
  leaf: "bg-leaf",
};

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
