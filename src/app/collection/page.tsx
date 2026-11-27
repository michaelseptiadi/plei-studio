import type { Metadata } from "next";
import { Doodle } from "@/components/brand/Doodles";
import { CircleSticker, TagSticker } from "@/components/brand/Sticker";
import { Photo } from "@/components/media/Photo";
import { Polaroid } from "@/components/media/Polaroid";
import { ProductCard } from "@/components/product/ProductCard";
import { InquiryCTA } from "@/components/sections/InquiryCTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { heroImages } from "@/data/content";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "The Collection",
  description:
    "Meet the Plei Studio cutlery collection — playful, nostalgic beaded spoons, forks and knives for everyday tables and little moments.",
  alternates: { canonical: "/collection" },
  openGraph: { title: "The Collection · Plei Studio", url: "/collection" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const notes = [
  { text: "made for mixing & matching", doodle: "sparkle" as const },
  { text: "for every day, not just special days", doodle: "heart" as const },
  { text: "best enjoyed with good company", doodle: "smile" as const },
];

export default function CollectionPage() {
  const placeholderCount = products.filter((p) => p.isPlaceholder).length;
  return (
    <>
      {/* ── Hero ── */}
      <section aria-labelledby="collection-title" className="pb-16 pt-12 lg:pb-20 lg:pt-16">
        <div className="shell grid items-center gap-x-12 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow enter" style={d(0)}>
              the collection · {products.length} pieces
            </p>
            <h1 id="collection-title" className="enter mt-5 font-display text-[5.2rem] leading-[0.78] sm:text-[7.5rem] lg:text-[8.4rem]" style={d(90)}>
              The Collection
            </h1>
            <p className="enter mt-8 max-w-md text-lg leading-relaxed" style={d(200)}>
              A little family of spoons, a fork and a knife — each with its own beads, its own colors and its own
              favourite meal. Think of them less as a set and more as a group of friends.
            </p>
            <ul className="enter mt-8 flex flex-wrap gap-2.5" style={d(280)} aria-label="In the collection">
              {[`${products.filter((p) => p.type === "Spoon").length} spoons`, "1 fork", "1 knife"].map((t) => (
                <li key={t} className="eyebrow rounded-full border-[1.5px] border-ink bg-paper px-3 py-1 text-[0.7rem]">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto aspect-[10/11] w-full max-w-[34rem] lg:col-span-6 lg:max-w-none">
            <div
              className="drop absolute right-[1%] top-[1%] w-[68%]"
              style={{ ...d(200), "--r": "2deg", transform: "rotate(var(--r))" } as React.CSSProperties}
            >
              <Photo
                image={heroImages.collection}
                className="card-print aspect-[4/5] shadow-[var(--shadow-print-lg)]"
                sizes="(min-width: 1024px) 32vw, 68vw"
                priority
              />
              <div className="absolute -left-6 -top-5">
                <TagSticker color="butter" rotate={-6}>
                  meet the gang
                </TagSticker>
              </div>
            </div>
            <div
              className="drop absolute bottom-[1%] left-[1%] w-[42%]"
              style={{ ...d(420), "--r": "-6deg", transform: "rotate(var(--r))" } as React.CSSProperties}
            >
              <Polaroid image={heroImages.collectionDetail} caption="pick a favourite" tape="turquoise" aspect="aspect-square" sizes="(min-width: 1024px) 20vw, 42vw" />
            </div>
            <div className="enter absolute bottom-[4%] right-[2%] w-24 sm:w-32" style={d(700)}>
              <CircleSticker
                id="collection-sticker"
                text="playful ✿ nostalgic ✿ expressive ✿ "
                color="blush"
                rotate={10}
                center={<Doodle name="spoon" className="h-10 w-5" strokeWidth={4} />}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Product showcase ── */}
      <section aria-labelledby="pieces-title" className="py-20 lg:py-24">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="pieces-title" eyebrow="pick a favourite" title="Meet the pieces" size="md" />
            {placeholderCount > 0 && (
              <p className="flex items-center gap-2.5 text-sm" data-reveal suppressHydrationWarning>
                <span className="stamp border-turquoise">details tbc</span>
                names & specs coming soon
              </p>
            )}
          </div>

          <ul className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-20">
            {products.map((p, i) => (
              <li key={p.slug} className={i % 3 === 1 ? "lg:mt-12" : undefined}>
                <ProductCard product={p} index={i} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Collection story ── */}
      <section aria-labelledby="collection-story-title" className="edge-wobble-y bg-sage py-28 lg:py-32">
        <div className="shell grid items-center gap-x-12 gap-y-20 lg:grid-cols-12">
          <div className="relative mx-auto aspect-square w-full max-w-[30rem] lg:col-span-6 lg:max-w-none">
            {[products[0], products[4], products[2]].map((p, i) => (
              <div
                key={p.slug}
                className="absolute w-[56%]"
                data-reveal="pop" suppressHydrationWarning
                style={
                  {
                    "--r": `${[-8, 4, -2][i]}deg`,
                    "--d": `${i * 140}ms`,
                    left: ["0%", "40%", "18%"][i],
                    top: ["4%", "0%", "38%"][i],
                    transform: "rotate(var(--r))",
                    zIndex: i,
                  } as React.CSSProperties
                }
              >
                <Polaroid image={p.images[1]} caption={`no. ${p.index}`} sizes="(min-width: 1024px) 26vw, 56vw" aspect="aspect-square" tape={i === 2 ? "turquoise" : undefined} />
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <SectionHeading
              id="collection-story-title"
              eyebrow="the story behind the collection"
              title="Everyday objects deserve a little personality."
            />
            <div className="mt-8 space-y-4" data-reveal suppressHydrationWarning style={d(120)}>
              <p>
                Remember the good spoons — the ones saved for birthdays and guests? This collection is a little love letter
                to them, and a gentle nudge to stop saving them for later.
              </p>
              <p>
                Bright colors, mismatched details and a bit of wobble: every piece is here to turn an ordinary meal into a
                small, personal celebration.
              </p>
            </div>
            <ul className="mt-9 space-y-3.5" data-reveal suppressHydrationWarning style={d(220)}>
              {notes.map((n) => (
                <li key={n.text} className="flex items-center gap-3 font-heading text-[1.7rem] leading-tight">
                  <Doodle name={n.doodle} className="h-7 w-7 shrink-0" fill="var(--color-paper)" strokeWidth={4.5} />
                  {n.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <InquiryCTA
        eyebrow="see something you love?"
        title="Ask us about a piece."
        body="Phase one is all about saying hello — pieces aren't available to buy online just yet. Tell us what caught your eye and we'll share everything we know."
        cta="Ask about a piece"
        cloth="blush"
      />
    </>
  );
}
