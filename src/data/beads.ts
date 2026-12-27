import type { StaticImageData } from "next/image";
import type { Bead, BeadLook } from "@/lib/types";

import bc2461 from "@/assets/photos/beads/bc-2461.jpg";
import bc2371 from "@/assets/photos/beads/bc-2371.jpg";
import bc2451 from "@/assets/photos/beads/bc-2451.jpg";
import bc2491 from "@/assets/photos/beads/bc-2491.jpg";
import bc2531 from "@/assets/photos/beads/bc-2531.jpg";
import bc2121 from "@/assets/photos/beads/bc-2121.jpg";
import bc2481 from "@/assets/photos/beads/bc-2481.jpg";
import bc2291 from "@/assets/photos/beads/bc-2291.jpg";
import bc2431 from "@/assets/photos/beads/bc-2431.jpg";
import bc2541 from "@/assets/photos/beads/bc-2541.jpg";
import bc2051 from "@/assets/photos/beads/bc-2051.jpg";
import bc2441 from "@/assets/photos/beads/bc-2441.jpg";
import bc2251 from "@/assets/photos/beads/bc-2251.jpg";
import bc2271 from "@/assets/photos/beads/bc-2271.jpg";
import bc2261 from "@/assets/photos/beads/bc-2261.jpg";
import bc2361 from "@/assets/photos/beads/bc-2361.jpg";
import bc2551 from "@/assets/photos/beads/bc-2551.jpg";
import bc2011 from "@/assets/photos/beads/bc-2011.jpg";
import bc2111 from "@/assets/photos/beads/bc-2111.jpg";
import bc2301 from "@/assets/photos/beads/bc-2301.jpg";
import bc2411 from "@/assets/photos/beads/bc-2411.jpg";
import bc2281 from "@/assets/photos/beads/bc-2281.jpg";
import bc2561 from "@/assets/photos/beads/bc-2561.jpg";
import bc2041 from "@/assets/photos/beads/bc-2041.jpg";
import bc2241 from "@/assets/photos/beads/bc-2241.jpg";
import bc2341 from "@/assets/photos/beads/bc-2341.jpg";
import bc2331 from "@/assets/photos/beads/bc-2331.jpg";
import bc2351 from "@/assets/photos/beads/bc-2351.jpg";
import bc2381 from "@/assets/photos/beads/bc-2381.jpg";
import bc28671 from "@/assets/photos/beads/bc-28671.jpg";
import bc2321 from "@/assets/photos/beads/bc-2321.jpg";
import bc2581 from "@/assets/photos/beads/bc-2581.jpg";
import bc28661 from "@/assets/photos/beads/bc-28661.jpg";
import bc2521 from "@/assets/photos/beads/bc-2521.jpg";
import bc2101 from "@/assets/photos/beads/bc-2101.jpg";
import bc2501 from "@/assets/photos/beads/bc-2501.jpg";
import bc2591 from "@/assets/photos/beads/bc-2591.jpg";
import bc2571 from "@/assets/photos/beads/bc-2571.jpg";
import bc2601 from "@/assets/photos/beads/bc-2601.jpg";
import bc2311 from "@/assets/photos/beads/bc-2311.jpg";
import bc2271_b from "@/assets/photos/beads/bc-2271-b.jpg";
import bc2091 from "@/assets/photos/beads/bc-2091.jpg";
import bc2511 from "@/assets/photos/beads/bc-2511.jpg";
import bc2421 from "@/assets/photos/beads/bc-2421.jpg";
import bc2471 from "@/assets/photos/beads/bc-2471.jpg";

/**
 * "The Bead library" from PLEI STUDIO_CATALOGUE 2026, in catalogue order
 * (five pages of nine). Codes are as printed.
 *   - `looks`: what the photo shows, used as alt text
 *   - `look`: how the bead is drawn in the bead builder (shape, color, pattern),
 *     matched by eye to the photo. Tweak here if a bead looks off.
 *
 * Note: the catalogue prints BC-2271 twice (cream ovals on page 4, black beads
 * on page 7), and BC-28661 / BC-28671 have an extra digit. Kept as printed
 * until Plei confirms the right codes.
 */
const library: Array<{ id: string; src: StaticImageData; looks: string; look: BeadLook }> = [
  { id: "2461", src: bc2461, looks: "turquoise beads with dark veins", look: { shape: "round", colors: ["#3fa4a0"], accent: "#173a36", pattern: "speckle" } },
  { id: "2371", src: bc2371, looks: "pale pink frosted beads", look: { shape: "disc", colors: ["#ecccc2"] } },
  { id: "2451", src: bc2451, looks: "sunny yellow beads", look: { shape: "round", colors: ["#eac212"], accent: "#f6e27a", pattern: "swirl" } },
  { id: "2491", src: bc2491, looks: "jade green beads", look: { shape: "round", colors: ["#3c8a50"], accent: "#8fc193", pattern: "swirl" } },
  { id: "2531", src: bc2531, looks: "bubblegum pink beads", look: { shape: "round", colors: ["#eca2a7"] } },
  { id: "2121", src: bc2121, looks: "lilac, lemon and periwinkle beads", look: { shape: "disc", colors: ["#b59be3", "#efe48c", "#7f9ce2"], pattern: "mix" } },
  { id: "2481", src: bc2481, looks: "butter cream beads", look: { shape: "round", colors: ["#ebe1a2"] } },
  { id: "2291", src: bc2291, looks: "coral beads", look: { shape: "round", colors: ["#d77c4c"], accent: "#eeaa80", pattern: "swirl" } },
  { id: "2431", src: bc2431, looks: "olive green beads", look: { shape: "round", colors: ["#5c6420"], accent: "#8e9444", pattern: "swirl" } },
  { id: "2541", src: bc2541, looks: "white swirled beads", look: { shape: "small", colors: ["#eef0eb"], accent: "#c6c9bf", pattern: "swirl" } },
  { id: "2051", src: bc2051, looks: "pale blue barrel beads", look: { shape: "tube", colors: ["#90bac6"], accent: "#c4dde1", pattern: "swirl" } },
  { id: "2441", src: bc2441, looks: "glossy black beads", look: { shape: "round", colors: ["#141517"] } },
  { id: "2251", src: bc2251, looks: "clear amber ribbed oval beads", look: { shape: "oval", colors: ["#c58e1e"], accent: "#e6bc52", pattern: "ribbed" } },
  { id: "2271", src: bc2271, looks: "creamy white oval beads", look: { shape: "oval", colors: ["#ede4c3"], accent: "#f8f3e2", pattern: "swirl" } },
  { id: "2261", src: bc2261, looks: "honey amber oval beads", look: { shape: "oval", colors: ["#ab6b0c"], accent: "#d49936", pattern: "swirl" } },
  { id: "2361", src: bc2361, looks: "dark brown beads", look: { shape: "round", colors: ["#4b2915"], accent: "#7c5732", pattern: "swirl" } },
  { id: "2551", src: bc2551, looks: "tan and honey ring beads", look: { shape: "ring", colors: ["#b98b2d", "#dcb44c", "#7c5b1d"], pattern: "mix" } },
  { id: "2011", src: bc2011, looks: "pale peach round beads", look: { shape: "round", colors: ["#ecd5ba"] } },
  { id: "2111", src: bc2111, looks: "mixed olive, red, navy and gold beads", look: { shape: "round", colors: ["#5e6a24", "#b2282c", "#283a68", "#c8a24c"], pattern: "mix" } },
  { id: "2301", src: bc2301, looks: "cream beads with brown markings", look: { shape: "round", colors: ["#e3d4a6"], accent: "#8f6b33", pattern: "speckle" } },
  { id: "2411", src: bc2411, looks: "white beads with black spots", look: { shape: "small", colors: ["#ebe6d6"], accent: "#1e1c16", pattern: "speckle" } },
  { id: "2281", src: bc2281, looks: "deep green beads", look: { shape: "round", colors: ["#3f4b15"], accent: "#6d7c2e", pattern: "swirl" } },
  { id: "2561", src: bc2561, looks: "small cream beads", look: { shape: "small", colors: ["#e7d9a6"] } },
  { id: "2041", src: bc2041, looks: "peach beads", look: { shape: "round", colors: ["#e49b6a"], accent: "#f3c39e", pattern: "swirl" } },
  { id: "2241", src: bc2241, looks: "orange-brown disc beads", look: { shape: "disc", colors: ["#aa5620"], accent: "#6b2b0c", pattern: "swirl" } },
  { id: "2341", src: bc2341, looks: "lime green disc beads", look: { shape: "disc", colors: ["#9ca91f"] } },
  { id: "2331", src: bc2331, looks: "periwinkle blue disc beads", look: { shape: "disc", colors: ["#809fd7"], accent: "#bacdeb", pattern: "swirl" } },
  { id: "2351", src: bc2351, looks: "light pink disc beads", look: { shape: "disc", colors: ["#e8c6c6"] } },
  { id: "2381", src: bc2381, looks: "clear frosted cube beads", look: { shape: "cube", colors: ["#e5e7e3"], accent: "#f7f8f5", pattern: "swirl" } },
  { id: "28671", src: bc28671, looks: "white and brown tube beads", look: { shape: "tube", colors: ["#ede7d5"], accent: "#7b6541", pattern: "speckle" } },
  { id: "2321", src: bc2321, looks: "brown marbled beads", look: { shape: "round", colors: ["#6f3b15"], accent: "#aa7c4e", pattern: "swirl" } },
  { id: "2581", src: bc2581, looks: "shiny silver beads", look: { shape: "small", colors: ["#b9bab6"], accent: "#f2f2f0", pattern: "metal" } },
  { id: "28661", src: bc28661, looks: "amber orange beads", look: { shape: "round", colors: ["#ba580d"], accent: "#dc8d2c", pattern: "swirl" } },
  { id: "2521", src: bc2521, looks: "small clear frosted beads", look: { shape: "small", colors: ["#e8e3dc"] } },
  { id: "2101", src: bc2101, looks: "pink, teal and blue floral beads", look: { shape: "round", colors: ["#e7b2b8", "#3f8c87", "#eef0f2"], accent: "#2f4fa0", pattern: "mix" } },
  { id: "2501", src: bc2501, looks: "blue and white speckled beads", look: { shape: "round", colors: ["#3a476f"], accent: "#dadce1", pattern: "speckle" } },
  { id: "2591", src: bc2591, looks: "lime green beads with white stripes", look: { shape: "round", colors: ["#90d21b"], accent: "#f6f8ea", pattern: "stripe" } },
  { id: "2571", src: bc2571, looks: "small peach beads", look: { shape: "small", colors: ["#eca171"] } },
  { id: "2601", src: bc2601, looks: "brown marbled oval beads", look: { shape: "oval", colors: ["#8b5f1d"], accent: "#4b2b0b", pattern: "swirl" } },
  { id: "2311", src: bc2311, looks: "smoky grey-brown beads", look: { shape: "round", colors: ["#4c4131"], accent: "#8b7e5f", pattern: "swirl" } },
  { id: "2271-b", src: bc2271_b, looks: "black beads", look: { shape: "round", colors: ["#151515"], accent: "#3b3b3b", pattern: "swirl" } },
  { id: "2091", src: bc2091, looks: "pink tube beads", look: { shape: "tube", colors: ["#e1919b"], accent: "#f3c3c9", pattern: "swirl" } },
  { id: "2511", src: bc2511, looks: "orange beads", look: { shape: "round", colors: ["#e17b13"] } },
  { id: "2421", src: bc2421, looks: "deep red beads", look: { shape: "round", colors: ["#5d0d0f"], accent: "#8f2b27", pattern: "swirl" } },
  { id: "2471", src: bc2471, looks: "dark brown chunky beads", look: { shape: "oval", colors: ["#251611"], accent: "#4b3327", pattern: "swirl" } },
];

export const beads: Bead[] = library.map(({ id, src, looks, look }) => {
  const code = `BC-${id.replace(/-b$/, "")}`;
  return { id, code, look, image: { src, alt: `${code}: a small bowl of ${looks}` } };
});

/** A colorful handful for previews on other pages. */
const PREVIEW = ["2461", "2531", "2451", "2491", "2331", "2101"];
export const beadPreview = PREVIEW.map((id) => beads.find((b) => b.id === id)!);
