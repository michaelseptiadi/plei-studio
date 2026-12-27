import { BeadPreview } from "@/components/sections/BeadPreview";
import { CutleryRow } from "@/components/sections/CutleryRow";
import { IdentityNote } from "@/components/sections/IdentityNote";
import { MoodboardHero } from "@/components/sections/MoodboardHero";
import { Offerings } from "@/components/sections/Offerings";
import { SocialPreview } from "@/components/sections/SocialPreview";

/**
 * Home follows the Plei Studio brand moodboard: crumpled paper, a photo
 * collage with mood words, the brand words, then the cutlery, the bead
 * library, everything else Plei does and the social feed.
 */
export default function HomePage() {
  return (
    <div className="paper-texture">
      <MoodboardHero />

      <IdentityNote />

      <CutleryRow />

      <BeadPreview />

      <Offerings />

      <SocialPreview />
    </div>
  );
}
