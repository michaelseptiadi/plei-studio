import { CircleSticker } from "@/components/brand/Sticker";
import { Photo } from "@/components/media/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { heroImages } from "@/data/content";
import { whatsappUrl } from "@/data/site";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="pb-16 pt-10 sm:pt-14 lg:pb-24 lg:pt-20">
      <div className="shell grid items-center gap-x-14 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow enter flex items-center gap-2" style={d(0)}>
            <span className="inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-ink bg-turquoise" />
            Plei Studio · beaded cutlery
          </p>

          <h1
            id="hero-title"
            className="enter mt-6 font-display text-[3.5rem] leading-[0.95] sm:text-[4.8rem] lg:text-[5.1rem] xl:text-[5.9rem]"
            style={d(80)}
          >
            Your table, your <span className="highlight">little</span> world.
          </h1>

          <p className="enter mt-8 max-w-[27rem] text-lg leading-relaxed" style={d(160)}>
            Spoons, forks and knives with colorful beaded handles. Take some home, or bead your own with us.
          </p>

          <div className="enter mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={d(240)}>
            <ButtonLink href="/collection">Explore the Collection</ButtonLink>
            <ButtonLink href={whatsappUrl} external variant="text" arrow={false}>
              Chat with us
            </ButtonLink>
          </div>
        </div>

        <div className="enter relative grid grid-cols-5 items-end gap-4 sm:gap-6 lg:col-span-6" style={d(200)}>
          <figure className="col-span-3 rotate-[1.5deg]">
            <Photo image={heroImages.homeMain} sizes="(min-width: 1024px) 30vw, 60vw" className="frame aspect-[4/5]" priority />
            <figcaption className="mt-2 font-hand text-[1.1rem] leading-[1.6]">two of a kind</figcaption>
          </figure>
          <figure className="col-span-2 -rotate-3">
            <Photo image={heroImages.homeDetail} sizes="(min-width: 1024px) 20vw, 40vw" className="frame aspect-[4/5]" />
            <figcaption className="mt-2 font-hand text-[1.1rem] leading-[1.6]">bead by bead</figcaption>
          </figure>
          <div className="absolute -left-4 -top-8 w-24 sm:-left-8 sm:w-32">
            <CircleSticker id="hero-sticker" text="imperfectly beautiful ✿ imperfectly beautiful ✿ " />
          </div>
        </div>
      </div>
    </section>
  );
}
