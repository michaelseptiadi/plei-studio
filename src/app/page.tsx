import { Marquee } from "@/components/brand/Marquee";
import { BrandIntro } from "@/components/sections/BrandIntro";
import { FeaturedCollection } from "@/components/sections/FeaturedCollection";
import { HomeHero } from "@/components/sections/HomeHero";
import { InquiryCTA } from "@/components/sections/InquiryCTA";
import { MoreWays } from "@/components/sections/MoreWays";
import { SocialPreview } from "@/components/sections/SocialPreview";
import { marqueeWords } from "@/data/content";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <Marquee words={marqueeWords} className="bg-turquoise" />

      <BrandIntro />

      <FeaturedCollection />

      <MoreWays />

      <SocialPreview />

      <InquiryCTA />
    </>
  );
}
