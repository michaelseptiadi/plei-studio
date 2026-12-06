import { ButtonLink } from "@/components/ui/Button";
import { whatsappUrl } from "@/data/site";
import { BG_CLASS, cn } from "@/lib/brand";
import type { BrandColor } from "@/lib/types";

/** A color panel inviting people to chat on WhatsApp. */
export function InquiryCTA({
  eyebrow = "questions? ideas? just hi?",
  title = "Let's set the table together.",
  body = "Questions about a piece, a workshop or a collab? Just say hi.",
  cta = "Chat with us",
  href = whatsappUrl,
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
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-heading text-[1.9rem] leading-[1.35] sm:text-[2.6rem]">{title}</h2>
          <p className="mx-auto mt-5 max-w-md">{body}</p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href={href} external={href.startsWith("http")}>
              {cta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
