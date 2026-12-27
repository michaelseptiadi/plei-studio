import { Photo } from "@/components/media/Photo";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import { offerings } from "@/data/content";
import { whatsappLink } from "@/data/site";

/**
 * "More ways to plei": kits, workshops, gifts and pop-ups in the same
 * square-photo grid as the catalogue. Each tile opens WhatsApp with a message ready.
 */
export function Offerings() {
  return (
    <section aria-labelledby="offerings-title" className="section">
      <div className="shell">
        <h2
          id="offerings-title"
          className="font-heading text-[2.1rem] leading-[1.3] sm:text-[2.8rem] lg:text-[3.2rem]"
          data-reveal
          suppressHydrationWarning
        >
          More ways to plei
        </h2>

        <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:mt-11 lg:grid-cols-4 lg:gap-x-8">
          {offerings.map((o, i) => (
            <li key={o.title} data-reveal suppressHydrationWarning style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
              <a
                href={whatsappLink(o.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="group block text-center focus-visible:outline-offset-4"
              >
                <Photo
                  image={o.image}
                  sizes="(min-width: 1024px) 22vw, 46vw"
                  className="aspect-square"
                  imgClassName="transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.04]"
                />
                <h3 className="caption">{o.title}</h3>
                <p className="mt-1 text-[0.82rem] leading-snug text-ink/70">{o.body}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[0.8rem] font-bold underline decoration-ink/40 underline-offset-4 group-hover:decoration-ink">
                  Ask us
                  <ArrowUpRight />
                </span>
                <span className="sr-only">{" on WhatsApp (opens in a new tab)"}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
