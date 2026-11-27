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

      <section aria-labelledby="philosophy-title" className="section">
        <div className="shell">
          <SectionHeading
            id="philosophy-title"
            align="center"
            eyebrow="what we believe"
            title={
              <>
                Small things, <span className="highlight">big feelings.</span>
              </>
            }
          />
          <div className="mt-14">
            <PillarCards pillars={homePillars} />
          </div>
        </div>
      </section>

      <LifestyleGallery />

      <SocialPreview />

      <InquiryCTA />
    </>
  );
}
