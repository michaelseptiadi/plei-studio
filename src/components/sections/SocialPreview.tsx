import { SocialIcon } from "@/components/layout/SocialIcon";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { primarySocial, site } from "@/data/site";

/** Social feed preview. Tiles follow the guideline's social feed categories. */
export function SocialPreview() {
  const linked = site.socials.filter((s) => s.url);

  return (
    <section aria-labelledby="social-title" className="pb-16 lg:pb-24">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="social-title"
            title="Come play with us"
            intro={
              linked.length > 0 ? (
                <span className="flex flex-wrap gap-x-6 gap-y-2">
                  {linked.map((s) => (
                    <a
                      key={s.platform}
                      href={s.url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
                    >
                      <SocialIcon platform={s.platform} className="h-5 w-5 shrink-0" />
                      {s.handle ?? s.platform}
                      <span className="sr-only">{` on ${s.platform} (opens in a new tab)`}</span>
                    </a>
                  ))}
                </span>
              ) : undefined
            }
          />
          <div className="shrink-0">
            <ButtonLink href={primarySocial.url} external variant="turquoise" placeholderNote="instagram link to be added">
              Follow Plei Studio
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
