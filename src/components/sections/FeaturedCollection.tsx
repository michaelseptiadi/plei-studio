import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { ScrollButtons } from "@/components/ui/ScrollButtons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { products } from "@/data/products";
import { whatsappLink } from "@/data/site";

const ITEM = "w-[70vw] max-w-[17.5rem] sm:w-[16rem] lg:w-[17.5rem]";

/** Every piece in one horizontal row (swipe, or the arrows on desktop), ending with a "See all" card. */
export function FeaturedCollection() {
  return (
    <section id="collection" aria-labelledby="featured-title" className="bg-oat py-20 lg:py-28">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="featured-title"
            eyebrow="the collection"
            title={
              <>
                Which one <span className="highlight">feels like you?</span>
              </>
            }
            intro="Every piece has its own mix of beads. Like one? Just ask."
          />
          <div className="flex shrink-0 items-center gap-6">
            <ButtonLink href={whatsappLink("Hi Plei Studio! I'm curious about your beaded cutlery.")} external variant="secondary">
              Ask about a piece
            </ButtonLink>
            <ScrollButtons targetId="collection-row" className="hidden md:flex" />
          </div>
        </div>
      </div>

      {/* pt/pb leave room for the hover lift and the pop-up note, which the scroll box would clip */}
      <ul id="collection-row" aria-label="Pieces in the collection" className="scroll-row mt-6 gap-4 pb-6 pt-8 sm:gap-6">
        {products.map((p, i) => (
          <li key={p.slug} className={ITEM}>
            <ProductCard product={p} index={i} sizes="(min-width: 1024px) 280px, (min-width: 640px) 256px, 70vw" />
          </li>
        ))}
        <li className={ITEM}>
          <Link href="/collection" className="group block rounded-2xl focus-visible:outline-offset-8">
            <div className="frame bg-paper p-2.5 transition-[translate,box-shadow] duration-300 ease-[var(--ease-bouncy)] group-hover:-translate-x-0.5 group-hover:-translate-y-1 group-hover:shadow-[var(--shadow-pop)] sm:p-3">
              <div className="flex aspect-[4/5] flex-col items-center justify-center rounded-[0.6rem] bg-butter text-center">
                <p className="font-display text-[2.6rem] leading-none">See all</p>
                <p className="eyebrow mt-3 text-[0.7rem]">{products.length} pieces</p>
                <span
                  className="mt-6 grid h-12 w-12 place-items-center rounded-full border-[1.5px] border-ink bg-paper transition-transform duration-300 ease-[var(--ease-bouncy)] group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 14" className="h-3 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 7h21M16 1.5 22 7l-6 5.5" />
                  </svg>
                </span>
              </div>
            </div>
          </Link>
        </li>
      </ul>
    </section>
  );
}
