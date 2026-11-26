import { Marquee } from "@/components/brand/Marquee";
import { BrandIntro } from "@/components/sections/BrandIntro";
import { FeaturedCollection } from "@/components/sections/FeaturedCollection";
import { HomeHero } from "@/components/sections/HomeHero";
import { InquiryCTA } from "@/components/sections/InquiryCTA";
import { LifestyleGallery } from "@/components/sections/LifestyleGallery";
import { PillarCards } from "@/components/sections/Pillars";
import { SocialPreview } from "@/components/sections/SocialPreview";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homePillars, marqueeWords } from "@/data/content";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <Marquee words={marqueeWords} className="bg-turquoise" />

      <BrandIntro />

      <FeaturedCollection />

      <section aria-labelledby="philosophy-title" className="py-24 lg:py-32">
        <div className="shell">
          <SectionHeading
            id="philosophy-title"
            align="center"
            eyebrow="what we believe"
            title={
              <>
                Small things, <span className="squiggle">big feelings.</span>
              </>
            }
            intro="Plei is about play, nostalgia and the joy of imperfectly beautiful things. Here's how that shows up at the table."
          />
          <div className="mt-16">
            <PillarCards pillars={homePillars} />
          </div>
        </div>
      </section>

      <Marquee words={["your table", "your little world", "your favourite spoon", "your people"]} className="bg-butter" reverse tilt={1} />

      <LifestyleGallery />

      <SocialPreview />

      <InquiryCTA />
    </>
  );
}
