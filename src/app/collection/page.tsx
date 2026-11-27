import type { Metadata } from "next";
import { Sparkle } from "@/components/brand/Sparkle";
import { CircleSticker } from "@/components/brand/Sticker";
import { Photo } from "@/components/media/Photo";
import { ProductCard } from "@/components/product/ProductCard";
import { InquiryCTA } from "@/components/sections/InquiryCTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { heroImages } from "@/data/content";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "The Collection",
  description:
    "Meet the Plei Studio collection: playful, nostalgic beaded spoons, forks and knives for everyday tables.",
  alternates: { canonical: "/collection" },
  openGraph: { title: "The Collection · Plei Studio", url: "/collection" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const notes = ["Made for mixing & matching", "For every day, not just guests", "A little gift for someone you love"];

export default function CollectionPage() {
  const placeholderCount = products.filter((p) => p.isPlaceholder).length;
  const spoons = products.filter((p) => p.type === "Spoon").length;
  const storyPieces = [products[0], products[4], products[2]];

  return (
    <>
      {/* ── Hero ── */}
      <section aria-labelledby="collection-title" className="section pt-10 sm:pt-14 lg:pt-20">
        <div className="shell grid items-center gap-x-14 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow enter" style={d(0)}>
              the collection · {products.length} pieces
            </p>
            <h1 id="collection-title" className="enter mt-5 font-display text-[4.8rem] leading-[0.82] sm:text-[6.6rem] lg:text-[7.4rem]" style={d(80)}>
              The Collection
            </h1>
            <p className="enter mt-8 max-w-md text-lg leading-relaxed" style={d(160)}>
              Everyday cutlery with handles of colorful beads. Every piece has its own mix.
            </p>
            <ul className="enter mt-8 flex flex-wrap gap-2" style={d(240)} aria-label="In the collection">
              {[`${spoons} spoons`, "1 fork", "1 knife"].map((t, i) => (
                <li key={t} className={`eyebrow rounded-full border-[1.5px] border-ink px-3 py-1 text-[0.7rem] ${["bg-turquoise", "bg-butter", "bg-blush"][i]}`}>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="enter relative lg:col-span-5 lg:col-start-8" style={d(160)}>
            <Photo image={heroImages.collection} className="frame aspect-[4/5] rotate-[1.5deg]" sizes="(min-width: 1024px) 38vw, 100vw" priority />
            <div className="absolute -bottom-8 -left-6 w-28 sm:-left-10 sm:w-32">
              <CircleSticker id="collection-sticker" text="playful ✿ nostalgic ✿ expressive ✿ " color="blush" rotate={10} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Product showcase ── */}
      <section aria-labelledby="pieces-title" className="section">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/10 pb-8">
            <SectionHeading id="pieces-title" eyebrow="pick a favourite" title="Meet the pieces" size="md" />
            {placeholderCount > 0 && (
              <p className="flex items-center gap-2.5 text-sm">
                <span className="pill">details tbc</span>
                names & specs coming soon
              </p>
            )}
          </div>

          <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
            {products.map((p, i) => (
              <li key={p.slug}>
                <ProductCard product={p} index={i} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Collection story ── */}
      <section aria-labelledby="collection-story-title" className="bg-sage py-20 lg:py-28">
        <div className="shell grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
          <ul className="grid grid-cols-3 gap-3 sm:gap-4 lg:col-span-6" aria-label="Close-ups of the beaded handles">
            {storyPieces.map((p, i) => (
              <li key={p.slug} data-reveal suppressHydrationWarning style={d(i * 80)}>
                <figure>
                  <Photo image={p.images[1]} sizes="(min-width: 1024px) 15vw, 33vw" className="frame aspect-[3/4] bg-paper" />
                  <figcaption className="mt-2 font-display text-[1.6rem] leading-none">no. {p.index}</figcaption>
                </figure>
              </li>
            ))}
          </ul>

          <div className="lg:col-span-5 lg:col-start-8">
            <SectionHeading
              id="collection-story-title"
              eyebrow="the story behind the collection"
              title={
                <>
                  Everyday objects deserve <span className="highlight [--hl:var(--color-butter)]">a little personality.</span>
                </>
              }
              size="md"
            />
            <p className="mt-6" data-reveal suppressHydrationWarning style={d(100)}>
              Simple cutlery, dressed up with beads in every color and pattern.
            </p>
            <ul className="mt-8 space-y-3" data-reveal suppressHydrationWarning style={d(160)}>
              {notes.map((n) => (
                <li key={n} className="flex items-center gap-3 font-heading text-[1.7rem] leading-tight">
                  <Sparkle className="h-5 w-5" fill="var(--color-paper)" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <InquiryCTA
        eyebrow="see something you love?"
        title="Ask us about a piece."
        body="Not for sale online yet. Tell us which piece caught your eye."
        cta="Ask about a piece"
        color="blush"
      />
    </>
  );
}
