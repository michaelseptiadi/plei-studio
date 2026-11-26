import type { BrandColor } from "./types";

/** Exact hex values from the Plei Studio Brand Guideline v1.0. */
export const BRAND: Record<BrandColor, string> = {
  ink: "#000000",
  paper: "#FDF9F3",
  turquoise: "#4ECDC4",
  oat: "#F1EDEA",
  sage: "#CBDDC1",
  blush: "#E8CBCB",
  butter: "#FFF298",
  leaf: "#448221",
};

/** Tailwind background classes per brand color (kept literal so Tailwind can see them). */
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

/** Small deterministic PRNG so placeholder art is stable across renders (no Math.random). */
export function seeded(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
