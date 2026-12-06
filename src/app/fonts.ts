import { Homemade_Apple, IBM_Plex_Mono } from "next/font/google";

/**
 * Plei Studio typefaces, self-hosted from Google Fonts at build time:
 *   - Homemade Apple: page titles, section headings and handwritten notes
 *     (`font-display`, `font-heading`, `font-hand`)
 *   - IBM Plex Mono: body copy, labels & buttons (`font-body`)
 * The "PLEI STUDIO" hand-lettering only appears in the logo, which is an SVG.
 */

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

export const fontVariables = [homemadeApple.variable, ibmPlexMono.variable].join(" ");
