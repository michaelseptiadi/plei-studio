import { BrandIntro } from "@/components/sections/BrandIntro";
import { FeaturedCollection } from "@/components/sections/FeaturedCollection";
import { HomeHero } from "@/components/sections/HomeHero";
import { SocialPreview } from "@/components/sections/SocialPreview";
import { WarningBanner } from "@/components/sections/WarningBanner";
import { WaysToPlei } from "@/components/sections/WaysToPlei";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <WaysToPlei />

      <FeaturedCollection />

      <BrandIntro />

      <SocialPreview />

      <WarningBanner />
    </>
  );
}
