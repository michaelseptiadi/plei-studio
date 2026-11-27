import { Lekton, Nanum_Pen_Script } from "next/font/google";
// import localFont from "next/font/local";

/**
 * Plei Studio uses two typefaces (Brand Guideline v1.0, "Fonts" page):
 *   - AC Real Adult: titles & sub-headings (`font-display`, `font-heading`)
 *   - Lekton: body copy & labels (`font-body`)
 * The "PLEI STUDIO" hand-lettering only appears in the logo, which is an SVG.
 */

/** Lekton: body typeface, self-hosted from Google Fonts at build time. */
export const lekton = Lekton({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-lekton",
  display: "swap",
});

/*
 * AC Real Adult: heading typeface. It isn't on Google Fonts, so it is
 * self-hosted from the licensed font file.
 *
 * TO SWITCH IT ON
 *   1. Put the font file at src/app/fonts/ac-real-adult.woff2
 *      (.otf or .ttf also work: change the path to match).
 *   2. Uncomment the `localFont` import above and the block below.
 *   3. Delete the Nanum Pen Script stand-in underneath it.
 * Every heading on the site switches over; no other file needs to change.
 */
// export const acRealAdult = localFont({
//   src: "./fonts/ac-real-adult.woff2",
//   weight: "400",
//   style: "normal",
//   variable: "--font-ac-real-adult",
//   display: "swap",
//   fallback: ["Bradley Hand", "cursive"],
// });

/**
 * STAND-IN for AC Real Adult until its file is added (see above).
 * Nanum Pen Script is the closest Google Font: a thin, narrow pen hand.
 */
export const acRealAdult = Nanum_Pen_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-ac-real-adult",
  display: "swap",
  fallback: ["Bradley Hand", "cursive"],
});

export const fontVariables = [lekton.variable, acRealAdult.variable].join(" ");
