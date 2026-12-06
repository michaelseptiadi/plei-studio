import Link from "next/link";
import { Photo } from "@/components/media/Photo";
import { ArrowUpRight, pillLink } from "@/components/ui/ArrowUpRight";
import { ScrollButtons } from "@/components/ui/ScrollButtons";
import { products } from "@/data/products";
import { site, whatsappLink } from "@/data/site";

const CELL = "w-[62vw] max-w-[16rem] border-r-[1.5px] border-ink first:border-l-[1.5px] sm:w-[15rem] lg:w-[16.5rem]";

/** Pieces that get a little speech-bubble sticker with their nickname. */
const STICKERED = new Set([0, 3]);

/**
 * The collection as a catalogue: numbered cells divided by ink lines, in one
 * row you can swipe (or move with the arrows on desktop), ending with "See all".
 * A thin "hi friend" strip underneath points to WhatsApp.
 */
export function FeaturedCollection() {
  return (
    <section id="collection" aria-labelledby="featured-title" className="pb-16 lg:pb-24">
      <div className="shell flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div>
          <h2 id="featured-title" className="font-heading text-[1.7rem] leading-[1.4] sm:text-[2.1rem]">
            Which one feels like you?
          </h2>
          <p className="mt-2 text-[0.95rem]">Every piece has its own mix of beads.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/collection" className={pillLink}>
            See all {products.length}
            <ArrowUpRight />
          </Link>
          <ScrollButtons targetId="collection-row" className="hidden md:flex" />
        </div>
      </div>

      <ul id="collection-row" aria-label="Pieces in the collection" className="scroll-row mt-7 border-y-[1.5px] border-ink">
        {products.map((p, i) => (
          <li key={p.slug} className={CELL}>
            <Link href={`/collection/${p.slug}`} className="group flex h-full flex-col p-3.5 transition-colors duration-200 hover:bg-oat focus-visible:-outline-offset-4 sm:p-4">
              <p className="text-[1.05rem] font-bold leading-none">No. {p.index}</p>
              <p className="mt-1.5 text-[0.75rem] leading-snug text-ink/70">
                {p.type}
                {p.isPlaceholder && " · details tbc"}
              </p>
              <div className="relative mt-4">
                <Photo
                  image={p.images[0]}
                  sizes="(min-width: 1024px) 240px, (min-width: 640px) 210px, 55vw"
                  className="aspect-[4/5] rounded-xl transition-transform duration-300 ease-[var(--ease-bouncy)] group-hover:-translate-y-1"
                />
                {STICKERED.has(i) && (
                  <span className="absolute -right-1.5 -top-2.5 rotate-[8deg] rounded-[50%] border-[1.5px] border-ink bg-butter px-3 py-1.5 text-[0.62rem] font-bold uppercase leading-none tracking-wide">
                    {p.note}!
                  </span>
                )}
              </div>
            </Link>
          </li>
        ))}
        <li className={CELL}>
          <Link href="/collection" className="group flex h-full min-h-[16rem] flex-col items-center justify-center gap-3 p-4 text-center transition-colors duration-200 hover:bg-butter focus-visible:-outline-offset-4">
            <span className="font-display text-[2.4rem] leading-none">See all</span>
            <span className="text-[0.8rem]">{products.length} pieces</span>
            <span className="mt-3 grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-ink bg-paper" aria-hidden="true">
              <ArrowUpRight />
            </span>
          </Link>
        </li>
      </ul>
    </section>
  );
}
