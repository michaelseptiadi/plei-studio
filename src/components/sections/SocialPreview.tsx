import { SocialIcon } from "@/components/layout/SocialIcon";
import { Photo } from "@/components/media/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { beads } from "@/data/beads";
import { getProduct } from "@/data/products";
import { primarySocial, site } from "@/data/site";
import type { ImageAsset } from "@/lib/types";

const piece = (slug: string) => getProduct(slug)!.image;

const bowl = (id: string) => beads.find((b) => b.id === id)!.image;

const feed: ImageAsset[] = [
  piece("butter-knife-a"),
  bowl("2091"),
  bowl("2591"),
  bowl("2101"),
  piece("butter-knife-b"),
  bowl("2451"),
];

/** Words beside the grid, after the "Social feed guideline" page of the brand guideline. */
const leftWords = ["true colors", "little gifts", "at the table"];
const rightWords = ["workshops", "sharing", "bead kits"];

/**
 * "Come play with us": a 3 by 2 grid of square photos like the guideline's
 * social feed page, with small words in the margins, then the socials.
 */
export function SocialPreview() {
  const linked = site.socials.filter((s) => s.url);

  return (
    <section aria-labelledby="social-title" className="section">
      <div className="shell">
        <h2 id="social-title" className="font-heading text-[2.1rem] leading-[1.3] sm:text-[2.8rem] lg:text-[3.2rem]" data-reveal suppressHydrationWarning>
          Come play with us
        </h2>

        <div className="mt-9 grid items-stretch gap-x-10 lg:mt-6 lg:grid-cols-[1fr_minmax(0,40rem)_1fr]">
          <ul aria-hidden="true" className="hidden flex-col justify-around py-6 text-right lg:flex">
            {leftWords.map((w, i) => (
              <li key={w} className="mood-label" style={{ marginRight: `${[2, 0, 5][i]}rem` }}>
                {w}
              </li>
            ))}
          </ul>

          <ul className="grid grid-cols-3 gap-2 sm:gap-4" data-reveal suppressHydrationWarning>
            {feed.map((image, i) => (
              <li key={i}>
                <Photo image={image} sizes="(min-width: 1024px) 13rem, 31vw" className="aspect-square" />
              </li>
            ))}
          </ul>

          <ul aria-hidden="true" className="hidden flex-col justify-around py-6 lg:flex">
            {rightWords.map((w, i) => (
              <li key={w} className="mood-label" style={{ marginLeft: `${[0, 4, 1][i]}rem` }}>
                {w}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col items-center gap-6 text-center">
          {linked.length > 0 && (
            <p className="flex flex-wrap justify-center gap-x-6 gap-y-2">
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
            </p>
          )}
          <ButtonLink href={primarySocial.url} external variant="turquoise" placeholderNote="instagram link to be added">
            Follow Plei Studio
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
