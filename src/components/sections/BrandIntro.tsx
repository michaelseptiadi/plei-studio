import { Photo } from "@/components/media/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { heroImages, identityWords } from "@/data/content";

const WORD_COLORS = ["bg-turquoise", "bg-butter", "bg-blush"];

export function BrandIntro() {
  return (
    <section aria-labelledby="intro-title" className="section">
      <div className="shell grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-5" data-reveal suppressHydrationWarning>
          <Photo image={heroImages.introA} sizes="(min-width: 1024px) 38vw, 100vw" className="frame aspect-[4/5]" />
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <SectionHeading
            id="intro-title"
            eyebrow="hello, nice to meet you"
            title={
              <>
                A creative clubhouse, <span className="highlight [--hl:var(--color-butter)]">now at your table.</span>
              </>
            }
          />
          <p className="mt-6 max-w-md text-[1.05rem]" data-reveal suppressHydrationWarning style={{ "--d": "100ms" } as React.CSSProperties}>
            Plei Studio is a playful creative clubhouse. Our cutlery gives simple spoons, forks and knives a handle full of colorful beads.
          </p>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Plei Studio in three words">
            {identityWords.map((w, i) => (
              <li key={w} className={`rounded-full border-[1.5px] border-ink px-4 pb-[0.35em] pt-[0.05em] font-display text-[1.25rem] leading-snug ${WORD_COLORS[i % WORD_COLORS.length]}`}>
                {w}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <ButtonLink href="/our-story" variant="secondary">
              Read our story
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
