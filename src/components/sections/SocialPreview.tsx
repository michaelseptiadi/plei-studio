import { SocialIcon } from "@/components/layout/SocialIcon";
import { Photo } from "@/components/media/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { Fillable } from "@/components/ui/Fillable";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { socialTiles } from "@/data/content";
import { primarySocial } from "@/data/site";

/** Social feed preview. Tiles follow the guideline's social feed categories. */
export function SocialPreview() {
  const handle = primarySocial.handle;
  return (
    <section aria-labelledby="social-title" className="section">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="social-title"
            eyebrow="follow along"
            title={`Come play with us on ${primarySocial.platform}`}
            intro={
              <p className="flex items-center gap-2">
                <SocialIcon platform={primarySocial.platform} className="h-5 w-5 shrink-0" />
                <Fillable value={handle} placeholder="@[instagram handle]" />
              </p>
            }
          />
          <div className="shrink-0">
            <ButtonLink href={primarySocial.url} external variant="turquoise" placeholderNote="instagram link to be added">
              Follow Plei Studio
            </ButtonLink>
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {socialTiles.map((t, i) => (
            <li key={t.label} data-reveal suppressHydrationWarning style={{ "--d": `${(i % 6) * 60}ms` } as React.CSSProperties}>
              <figure className="group relative transition-[translate] duration-300 ease-[var(--ease-bouncy)] hover:-translate-y-1">
                <Photo image={t.image} sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw" className="frame aspect-square" />
                <figcaption className="eyebrow absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-[1.5px] border-ink bg-paper px-3 py-1 text-[0.6rem]">
                  {t.label}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
