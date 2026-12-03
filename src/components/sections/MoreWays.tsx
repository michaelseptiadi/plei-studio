import { Photo } from "@/components/media/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { offerings } from "@/data/content";
import { whatsappLink } from "@/data/site";
import { BG_CLASS, cn } from "@/lib/brand";

/** Kits, workshops, custom orders and pop-ups. Each whole card opens WhatsApp with a message ready. */
export function MoreWays() {
  return (
    <section aria-labelledby="more-ways-title" className="section">
      <div className="shell">
        <SectionHeading
          id="more-ways-title"
          eyebrow="more ways to plei"
          title={
            <>
              Make it, gift it, <span className="highlight [--hl:var(--color-blush)]">play with it.</span>
            </>
          }
        />

        <ul className="mt-14 grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {offerings.map((o, i) => (
            <li key={o.title} data-reveal suppressHydrationWarning style={{ "--d": `${(i % 4) * 80}ms` } as React.CSSProperties}>
              <a
                href={whatsappLink(o.message)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "frame group flex h-full flex-col p-2.5 transition-[translate,box-shadow] duration-300 ease-[var(--ease-bouncy)] hover:-translate-y-1 hover:shadow-[var(--shadow-pop)] sm:p-3",
                  BG_CLASS[o.color],
                )}
              >
                {/* Decorative here: the card's title already names the link */}
                <Photo
                  image={{ ...o.image, alt: "" }}
                  sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw"
                  className="aspect-[4/3] rounded-[0.6rem] border-[1.5px] border-ink"
                />
                <div className="flex flex-1 flex-col px-2 pb-3 pt-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-[1.6rem] leading-tight">{o.title}</h3>
                    <svg
                      viewBox="0 0 16 16"
                      className="mt-2 h-4 w-4 shrink-0 transition-transform duration-300 ease-[var(--ease-bouncy)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 12 12 4M5.5 4H12v6.5" />
                    </svg>
                  </div>
                  <p className="mt-2 text-[0.95rem] leading-snug">{o.body}</p>
                </div>
                <span className="sr-only">{" (opens WhatsApp in a new tab)"}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
