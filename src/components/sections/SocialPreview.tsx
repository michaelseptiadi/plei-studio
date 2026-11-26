import { Doodle } from "@/components/brand/Doodles";
import { SocialIcon } from "@/components/layout/SocialIcon";
import { Photo } from "@/components/media/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { Fillable } from "@/components/ui/Fillable";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { socialTiles } from "@/data/content";
import { primarySocial } from "@/data/site";
import { cn } from "@/lib/brand";

const TILT = [-2, 1.5, -1, 2, -1.5, 1];

/** Social feed preview. Tiles follow the guideline's social feed categories. */
export function SocialPreview() {
  const handle = primarySocial.handle;
  return (
    <section aria-labelledby="social-title" className="relative overflow-hidden py-24 lg:py-28">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="social-title"
            eyebrow="follow along"
            title={
              <>
                Come play with us on <span className="squiggle">{primarySocial.platform}</span>
              </>
            }
            intro={
              <p className="flex items-center gap-2">
                <SocialIcon platform={primarySocial.platform} className="h-5 w-5 shrink-0" />
                <Fillable value={handle} placeholder="@[instagram handle]" />
              </p>
            }
          />
          <div className="shrink-0" data-reveal suppressHydrationWarning>
            <ButtonLink href={primarySocial.url} external variant="turquoise" placeholderNote="instagram link to be added">
              Follow Plei Studio
            </ButtonLink>
          </div>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {socialTiles.map((t, i) => (
            <li
              key={t.label}
              className="group"
              data-reveal suppressHydrationWarning
              style={{ "--d": `${(i % 6) * 70}ms`, "--r": `${TILT[i % TILT.length]}deg` } as React.CSSProperties}
            >
              <figure className="relative rotate-[var(--r)] transition-[rotate,translate] duration-500 ease-[var(--ease-bouncy)] group-hover:-translate-y-1.5 group-hover:rotate-0">
                <Photo image={t.image} sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw" className="card-print aspect-square" tag={false} />
                <figcaption
                  className={cn(
                    "eyebrow absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-[1.5px] border-ink bg-paper px-3 py-1 text-[0.62rem] shadow-[2px_2px_0_0_#000]",
                  )}
                >
                  {t.label}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-sm">
          <span className="stamp border-teal">preview — feed images to come</span>
        </p>
      </div>
      <Doodle name="swirl" className="pointer-events-none absolute -left-6 top-24 hidden h-16 w-32 text-turquoise xl:block" strokeWidth={3} />
    </section>
  );
}
