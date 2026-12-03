import { Homemade_Apple, IBM_Plex_Mono, Yuji_Boku } from "next/font/google";

/**
 * Plei Studio typefaces, all self-hosted from Google Fonts at build time:
 *   - Yuji Boku: page titles & section headings (`font-display`, `font-heading`)
 *   - Homemade Apple: handwritten captions & notes (`font-hand`)
 *   - IBM Plex Mono: body copy, labels & buttons (`font-body`)
 * The "PLEI STUDIO" hand-lettering only appears in the logo, which is an SVG.
 */

export const yujiBoku = Yuji_Boku({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-yuji-boku",
  display: "swap",
});

export const homemadeApple = Homemade_Apple({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-homemade-apple",
  display: "swap",
});

export const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const fontVariables = [yujiBoku.variable, homemadeApple.variable, ibmPlexMono.variable].join(" ");
