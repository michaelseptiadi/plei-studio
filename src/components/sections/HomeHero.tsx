import { Bead } from "@/components/brand/Bead";
import { CircleSticker } from "@/components/brand/Sticker";
import { Photo } from "@/components/media/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { heroFan } from "@/data/content";
import { whatsappUrl } from "@/data/site";
import { cn } from "@/lib/brand";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/**
 * Tilt, drop, slide-out distance, mat color and size for each fanned photo (left to right).
 * Phones show the middle three, sized by screen width so the fan keeps a margin on both sides;
 * all five appear from md up, where there is room for them.
 */
const OUTER = "md:w-[8.25rem] lg:w-[11.5rem]";
const INNER = "w-[27vw] sm:w-[11rem] md:w-[10.5rem] lg:w-[13rem]";
const FAN = [
  { r: "-10deg", y: "3.25rem", from: "20rem", mat: "bg-turquoise", size: OUTER, extra: "hidden md:block" },
  { r: "-5deg", y: "1.1rem", from: "10rem", mat: "bg-butter", size: INNER },
  { r: "1.5deg", y: "0rem", from: "0rem", mat: "bg-paper", size: "w-[35vw] sm:w-[13rem] md:w-[12rem] lg:w-[15rem]", extra: "z-[2]" },
  { r: "5deg", y: "1.1rem", from: "-10rem", mat: "bg-blush", size: INNER },
  { r: "10deg", y: "3.25rem", from: "-20rem", mat: "bg-sage", size: OUTER, extra: "hidden md:block" },
];

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="pb-20 pt-10 sm:pt-12 lg:pb-24">
      <div className="shell text-center">
        <p className="eyebrow enter inline-flex items-center gap-2" style={d(0)}>
          <Bead className="h-2.5 w-2.5" />
          Plei Studio · beaded cutlery
        </p>

        <h1 id="hero-title" className="enter mt-5 font-display text-[3.2rem] leading-[0.95] sm:text-[4.2rem] lg:text-[4.6rem]" style={d(80)}>
          Your table,
          <br />
          your <span className="highlight">little</span> world.
        </h1>

        <p className="enter mx-auto mt-6 max-w-[36rem] text-base leading-relaxed sm:text-lg" style={d(160)}>
          Spoons, forks and knives with colorful beaded handles. Take some home, or bead your own with us.
        </p>

        <div className="enter mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4" style={d(240)}>
          <ButtonLink href="/collection">Explore the Collection</ButtonLink>
          <ButtonLink href={whatsappUrl} external variant="text" arrow={false}>
            Chat with us
          </ButtonLink>
        </div>
      </div>

      {/* Snapshots fanned out on the table */}
      <div className="relative mt-12 flex items-start justify-center px-4 sm:mt-14">
        {heroFan.map((image, i) => {
          const f = FAN[i % FAN.length];
          return (
            <figure
              key={i}
              className={cn("fan-card frame relative -mx-2 shrink-0 p-1.5 sm:-mx-4 sm:p-2.5", f.mat, f.size, f.extra)}
              style={{ "--r": f.r, "--y": f.y, "--from-x": f.from, "--d": `${300 + Math.abs(i - 2) * 90}ms` } as React.CSSProperties}
            >
              <Photo image={image} sizes="(min-width: 1024px) 240px, (min-width: 640px) 216px, 36vw" className="aspect-[4/5] rounded-[0.6rem]" priority={i === 2} />
            </figure>
          );
        })}
        {/* the one round sticker, pinned to the middle photo */}
        <div
          className="enter pointer-events-none absolute left-[calc(50%+2.5rem)] top-[-2.5rem] z-[3] w-20 sm:left-[calc(50%+4rem)] sm:w-28 lg:left-[calc(50%+4.5rem)] lg:w-28"
          style={d(700)}
        >
          <CircleSticker id="hero-sticker" text="imperfectly beautiful ✿ imperfectly beautiful ✿ " />
        </div>
      </div>
    </section>
  );
}
