import { Lekton, Nanum_Pen_Script, Shadows_Into_Light } from "next/font/google";

/** Lekton — official Plei Studio body typeface (Google Fonts). */
export const lekton = Lekton({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-lekton",
  display: "swap",
});

/**
 * FALLBACK for "Loisa's Handwriting" (the hand-lettering used in the logo).
 * Replace by adding the real font in src/styles/brand-fonts.css.
 */
export const loisaFallback = Nanum_Pen_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-loisa-fallback",
  display: "swap",
});

/**
 * FALLBACK for "AC Real Adult" — the closest match to the guideline headings.
 * Replace by adding the real font in src/styles/brand-fonts.css.
 */
export const acRealAdultFallback = Shadows_Into_Light({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-ac-real-adult-fallback",
  display: "swap",
});

export const fontVariables = [lekton.variable, loisaFallback.variable, acRealAdultFallback.variable].join(" ");
