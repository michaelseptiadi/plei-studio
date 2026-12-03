import { Sparkle } from "@/components/brand/Sparkle";
import { ButtonLink } from "@/components/ui/Button";
import { BG_CLASS, cn } from "@/lib/brand";
import type { BrandColor } from "@/lib/types";

/** A color panel inviting people to get in touch. */
export function InquiryCTA({
  eyebrow = "questions? ideas? just hi?",
  title = "Let's set the table together.",
  body = "Questions about a piece, collabs or just hello.",
  cta = "Get in touch",
  href = "/contact",
  color = "butter",
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
  cta?: string;
  href?: string;
  color?: BrandColor;
}) {
  return (
    <section aria-label="Get in touch" className="section">
      <div className="shell">
        <div className={cn("frame rounded-3xl px-6 py-16 text-center sm:px-12 sm:py-20", BG_CLASS[color])} data-reveal suppressHydrationWarning>
          <p className="eyebrow flex items-center justify-center gap-2">
            <Sparkle className="h-3.5 w-3.5" fill="var(--color-paper)" />
            {eyebrow}
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl font-heading text-[2.1rem] leading-[1.15] sm:text-[3rem]">{title}</h2>
          <p className="mx-auto mt-5 max-w-md">{body}</p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href={href}>{cta}</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
