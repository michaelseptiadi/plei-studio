import { Doodle } from "@/components/brand/Doodles";
import { TagSticker, Tape } from "@/components/brand/Sticker";
import { Photo } from "@/components/media/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brandStatement, heroImages, identityWords } from "@/data/content";

export function BrandIntro() {
  return (
    <section aria-labelledby="intro-title" className="relative py-24 lg:py-32">
      <div className="shell grid items-center gap-x-12 gap-y-20 lg:grid-cols-12">
        {/* scrapbook page */}
        <div className="relative order-2 mx-auto w-full max-w-[32rem] lg:order-1 lg:col-span-5 lg:max-w-none">
          <div className="card-print dot-grid relative rotate-[-2deg] bg-oat p-5 pb-16 shadow-[var(--shadow-print)] sm:p-7 sm:pb-20" data-reveal suppressHydrationWarning style={{ "--reveal-rotate": "-6deg" } as React.CSSProperties}>
            <div className="grid grid-cols-5 gap-4">
              <div className="relative col-span-3 rotate-[1.5deg]">
                <Tape className="-top-3 left-6" color="turquoise" rotate={-8} />
                <Photo image={heroImages.introA} sizes="(min-width: 1024px) 22vw, 55vw" className="card-print aspect-[4/5]" />
              </div>
              <div className="relative col-span-2 mt-16 -rotate-3">
                <Tape className="-top-3 -right-4 w-16" color="blush" rotate={12} />
                <Photo image={heroImages.introB} sizes="(min-width: 1024px) 15vw, 40vw" className="card-print aspect-[3/4]" tag={false} />
              </div>
            </div>
            <p className="absolute bottom-4 left-6 font-display text-[2rem] leading-none sm:bottom-5 sm:text-[2.3rem]" aria-hidden="true">
              little things, big feelings
            </p>
            <Doodle name="heart" className="absolute -right-4 bottom-6 h-10 w-10 rotate-12" fill="var(--color-blush)" strokeWidth={4.5} />
          </div>
        </div>

        {/* copy */}
        <div className="relative order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <SectionHeading
            id="intro-title"
            eyebrow="hello, nice to meet you"
            title={
              <>
                A creative clubhouse, <span className="squiggle">now at your table.</span>
              </>
            }
          />
          <div className="mt-8 space-y-4 text-[1.08rem]" data-reveal suppressHydrationWarning style={{ "--d": "120ms" } as React.CSSProperties}>
            <p>{brandStatement}</p>
            <p>
              Our cutlery is where that feeling sits down for dinner: small, joyful objects for slow breakfasts, shared
              desserts and every ordinary meal in between.
            </p>
          </div>

          <ul className="mt-8 flex flex-wrap gap-3" aria-label="Plei Studio in three words" data-reveal suppressHydrationWarning style={{ "--d": "200ms" } as React.CSSProperties}>
            {identityWords.map((w, i) => (
              <li key={w}>
                <TagSticker color={(["turquoise", "butter", "blush"] as const)[i]} rotate={[-4, 3, -2][i]}>
                  {w}
                </TagSticker>
              </li>
            ))}
          </ul>

          <div className="mt-10" data-reveal suppressHydrationWarning style={{ "--d": "280ms" } as React.CSSProperties}>
            <ButtonLink href="/our-story" variant="secondary">
              Read our story
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
