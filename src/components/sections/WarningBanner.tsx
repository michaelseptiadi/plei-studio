import { Photo } from "@/components/media/Photo";
import { ArrowUpRight, pillLink } from "@/components/ui/ArrowUpRight";
import { products } from "@/data/products";
import { whatsappUrl } from "@/data/site";
import { cn } from "@/lib/brand";

/** Tilted "warning!" labels: placement on lg+ (stacked down the left side), tilt everywhere. */
const LABELS = [
  { pos: "lg:left-7 lg:top-9", tilt: "-rotate-[10deg]" },
  { pos: "lg:left-16 lg:top-[5.5rem]", tilt: "rotate-[6deg]" },
  { pos: "lg:left-6 lg:top-[9.25rem]", tilt: "-rotate-[4deg]" },
];

/** Closing blush banner: a playful line, one WhatsApp pill and a piece peeking in on the right. */
export function WarningBanner() {
  const piece = products[5] ?? products[0];

  return (
    <section aria-labelledby="banner-title" className="pb-16 lg:pb-24">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[1.75rem] border-[1.5px] border-ink bg-blush px-6 pb-12 pt-8 sm:px-10 lg:grid lg:grid-cols-12 lg:items-center lg:gap-6 lg:py-16">
          <ul className="mb-8 flex justify-center gap-2 lg:mb-0" aria-hidden="true">
            {LABELS.map((l, i) => (
              <li
                key={i}
                className={cn(
                  "rounded-[50%] border-[1.5px] border-ink bg-leaf px-4 py-2 text-[0.62rem] font-bold uppercase leading-none tracking-[0.14em] text-paper lg:absolute lg:px-5 lg:py-2.5 lg:text-[0.68rem]",
                  l.pos,
                  l.tilt,
                )}
              >
                warning!
              </li>
            ))}
          </ul>

          <div className="text-center lg:col-span-7 lg:col-start-3">
            <h2 id="banner-title" className="mx-auto max-w-[30rem] font-heading text-[1.8rem] leading-[1.35] sm:text-[2.4rem]">
              Side effects include: beading everything in sight.
            </h2>
            <p className="mx-auto mt-4 max-w-sm text-[0.95rem]">Questions about a piece, a workshop or a collab? Just say hi.</p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={cn(pillLink, "mt-7 px-5 py-2.5")}>
              Chat with us
              <ArrowUpRight />
              <span className="sr-only">{" on WhatsApp (opens in a new tab)"}</span>
            </a>
          </div>

          <div className="hidden lg:col-span-3 lg:block" aria-hidden="true">
            <Photo
              image={{ ...piece.images[0], alt: "" }}
              sizes="20vw"
              className="aspect-[4/5] rotate-[4deg] rounded-2xl border-[1.5px] border-ink"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
