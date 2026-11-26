import { Doodle } from "@/components/brand/Doodles";
import { CircleSticker } from "@/components/brand/Sticker";
import { Polaroid } from "@/components/media/Polaroid";
import { ButtonLink } from "@/components/ui/Button";
import { heroImages } from "@/data/content";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="relative pb-20 pt-10 sm:pt-14 lg:pb-28 lg:pt-16">
      <div className="shell grid items-center gap-x-10 gap-y-16 lg:grid-cols-12">
        {/* copy */}
        <div className="relative z-10 lg:col-span-6">
          <p className="eyebrow enter flex items-center gap-2" style={d(0)}>
            <span className="inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-ink bg-turquoise" />
            Plei Studio · cutlery for little moments
          </p>

          <h1 id="hero-title" className="mt-6 font-display text-[4.6rem] leading-[0.8] sm:text-[6.6rem] lg:text-[7.2rem] xl:text-[8.6rem]">
            <span className="enter block" style={d(80)}>
              Your table,
            </span>
            <span className="enter block" style={d(170)}>
              your{" "}
              <span className="relative inline-block px-1">
                little
                <Doodle
                  name="circle"
                  stretch
                  className="draw-on-load absolute -inset-x-5 -bottom-3 -top-1 h-[calc(100%+1rem)] w-[calc(100%+2.5rem)] text-turquoise"
                  strokeWidth={3.5}
                  style={d(700)}
                />
              </span>
            </span>
            <span className="enter block" style={d(260)}>
              world.
            </span>
          </h1>

          <p className="enter mt-9 max-w-[27rem] text-lg leading-relaxed" style={d(380)}>
            Playful, nostalgic cutlery for everyday tables — little objects that turn a Tuesday breakfast into a tiny
            celebration.
          </p>

          <div className="enter mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={d(470)}>
            <ButtonLink href="/collection">Explore the Collection</ButtonLink>
            <ButtonLink href="/our-story" variant="text">
              Our story
            </ButtonLink>
          </div>
        </div>

        {/* collage */}
        <div className="relative mx-auto aspect-[10/11] w-full max-w-[34rem] lg:col-span-6 lg:max-w-none">
          <div
            className="drop absolute right-[1%] top-[2%] w-[70%]"
            style={{ ...d(200), "--r": "3deg", transform: "rotate(var(--r))" } as React.CSSProperties}
          >
            <div className="transition-transform duration-500 ease-[var(--ease-bouncy)] hover:-rotate-2 hover:scale-[1.015]">
              <Polaroid
                image={heroImages.homeMain}
                caption="the good mug"
                tape="turquoise"
                sizes="(min-width: 1024px) 34vw, 70vw"
                priority
                tagPosition="top-right"
              />
            </div>
          </div>

          <div
            className="drop absolute bottom-[1%] left-[1%] w-[44%]"
            style={{ ...d(420), "--r": "-7deg", transform: "rotate(var(--r))" } as React.CSSProperties}
          >
            <div className="transition-transform duration-500 ease-[var(--ease-bouncy)] hover:rotate-3 hover:scale-[1.03]">
              <Polaroid image={heroImages.homeDetail} caption="no. 01, up close" tape="blush" tapeRotate={8} aspect="aspect-square" sizes="(min-width: 1024px) 22vw, 44vw" tag={false} />
            </div>
          </div>

          <div className="enter absolute left-[3%] top-[4%] w-[27%] max-w-[9.5rem]" style={d(650)}>
            <CircleSticker
              id="hero-sticker"
              text="imperfectly beautiful ✿ imperfectly beautiful ✿ "
              color="butter"
              center={<Doodle name="heart" className="h-9 w-9" fill="var(--color-blush)" strokeWidth={5} />}
            />
          </div>

          {/* hand-written annotation */}
          <div className="enter pointer-events-none absolute left-0 top-[33%] hidden w-[27%] sm:block" style={d(900)} aria-hidden="true">
            <p className="-rotate-6 font-display text-[1.9rem] leading-[0.9] lg:text-[2.1rem]">made for little moments</p>
            <Doodle name="arrow-down" className="draw-on-load ml-[30%] mt-1 h-14 w-8 rotate-[-18deg]" strokeWidth={2.4} style={d(1100)} />
          </div>

          <Doodle name="sparkle" className="enter absolute right-[-2%] top-[60%] h-10 w-10" fill="var(--color-turquoise)" strokeWidth={4} style={d(800)} />
          <Doodle name="star" className="enter absolute bottom-[6%] right-[12%] h-8 w-8" fill="var(--color-butter)" strokeWidth={4} style={d(950)} />
        </div>
      </div>
    </section>
  );
}
