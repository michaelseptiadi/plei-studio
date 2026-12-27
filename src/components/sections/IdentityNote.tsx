import Link from "next/link";
import { Photo } from "@/components/media/Photo";
import { ArrowUpRight, textLink } from "@/components/ui/ArrowUpRight";
import { beads } from "@/data/beads";
import { brandIdentity, heroImages, identityWords } from "@/data/content";

/**
 * Home: the "Brand identity in a words" page of the brand guideline, with the
 * clubhouse line beside two printed photos laid on the paper like the hero.
 */
export function IdentityNote() {
  return (
    <section aria-labelledby="identity-title" className="section pt-12 lg:pt-16">
      <div className="shell grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-6" data-reveal suppressHydrationWarning>
          <h2 id="identity-title" className="font-heading text-[2.1rem] leading-[1.3] sm:text-[2.8rem] lg:text-[3.2rem]">
            Plei in three words
          </h2>
          <p className="mood-label mt-5">{identityWords.join("   ·   ")}</p>
          <p className="mt-6 max-w-[34rem] text-[1rem] leading-[1.8] sm:text-[1.08rem]">{brandIdentity}</p>
          <Link href="/our-story" className={`${textLink} mt-7`}>
            Read our story
            <ArrowUpRight />
          </Link>
        </div>

        <div className="relative mx-auto aspect-[6/5] w-full max-w-[30rem] lg:col-span-5 lg:col-start-8 lg:max-w-none" data-reveal suppressHydrationWarning>
          <div className="print absolute left-[6%] top-0 w-[52%] rotate-[-1.5deg] !p-[1.6%]">
            <Photo image={heroImages.contact} sizes="(min-width: 1024px) 22vw, 50vw" className="aspect-[4/5]" />
          </div>
          <div className="print absolute left-[50%] top-[34%] w-[42%] rotate-[2deg] !p-[1.6%]">
            <Photo image={beads.find((b) => b.id === "2491")!.image} sizes="(min-width: 1024px) 18vw, 40vw" className="aspect-square" />
          </div>
        </div>
      </div>
    </section>
  );
}
