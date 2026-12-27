import { ButtonLink } from "@/components/ui/Button";
import { whatsappUrl } from "@/data/site";

/** Closing invitation to chat on WhatsApp: a centered handwritten line and one button, under a hairline. */
export function InquiryCTA({
  title = "Let's set the table together.",
  body,
  cta = "Chat with us",
  href = whatsappUrl,
}: {
  title?: string;
  body?: string;
  cta?: string;
  href?: string;
}) {
  return (
    <section aria-label="Get in touch" className="section">
      <div className="shell">
        <div className="border-t border-ink/15 pt-16 text-center sm:pt-20" data-reveal suppressHydrationWarning>
          <h2 className="mx-auto max-w-2xl font-heading text-[1.9rem] leading-[1.35] sm:text-[2.6rem]">{title}</h2>
          {body && <p className="mx-auto mt-4 max-w-md">{body}</p>}
          <div className="mt-9 flex justify-center">
            <ButtonLink href={href} external={href.startsWith("http")}>
              {cta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
