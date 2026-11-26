import { Doodle } from "@/components/brand/Doodles";
import { Tape } from "@/components/brand/Sticker";
import { ButtonLink } from "@/components/ui/Button";
import type { BrandColor } from "@/lib/types";

/** A paper note taped onto a gingham tablecloth, inviting people to get in touch. */
export function InquiryCTA({
  eyebrow = "questions? ideas? just hi?",
  title = "Let's set the table together.",
  body = "Curious about a piece, dreaming up a collaboration or simply want to say hello — we'd love to hear from you.",
  cta = "Get in touch",
  href = "/contact",
  cloth = "turquoise",
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
  cta?: string;
  href?: string;
  cloth?: BrandColor;
}) {
  return (
    <section aria-label="Get in touch" className="py-16 lg:py-24">
      <div className="shell">
        <div
          className="card-print gingham relative overflow-hidden px-5 py-16 shadow-[var(--shadow-print-lg)] sm:px-10 sm:py-20"
          style={{ "--gingham-color": `var(--color-${cloth})`, "--gingham-size": "2.5rem" } as React.CSSProperties}
          data-reveal suppressHydrationWarning
        >
          <div className="relative mx-auto max-w-2xl -rotate-1 rounded-sm border-[1.5px] border-ink bg-paper px-6 py-12 text-center shadow-[0_18px_30px_-18px_rgb(0_0_0/0.5)] sm:px-12">
            <Tape className="-top-3 left-6" color="butter" rotate={-10} />
            <Tape className="-top-3 right-6" color="blush" rotate={8} />
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="mt-4 font-heading text-[2.6rem] leading-[1.02] sm:text-6xl">{title}</h2>
            <p className="mx-auto mt-5 max-w-md">{body}</p>
            <div className="mt-8 flex justify-center">
              <ButtonLink href={href}>{cta}</ButtonLink>
            </div>
            <Doodle name="smile" className="absolute -bottom-6 -right-5 h-14 w-14 rotate-12" fill="var(--color-butter)" strokeWidth={3.5} />
          </div>
        </div>
      </div>
    </section>
  );
}
