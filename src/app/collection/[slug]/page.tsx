import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Doodle } from "@/components/brand/Doodles";
import { Tape } from "@/components/brand/Sticker";
import { Photo } from "@/components/media/Photo";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductDetails } from "@/components/product/ProductDetails";
import { ProductGallery } from "@/components/product/ProductGallery";
import { InquiryCTA } from "@/components/sections/InquiryCTA";
import { ButtonLink } from "@/components/ui/Button";
import { Fillable, PlaceholderCopy } from "@/components/ui/Fillable";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { photos } from "@/data/photos";
import { getProduct, getRelatedProducts, products } from "@/data/products";
import type { ImageAsset } from "@/lib/types";

/**
 * Every product in src/data/products.ts is prerendered at build time.
 * Unknown slugs resolve params at request time and return a real 404 (rather
 * than a streamed "soft" 404), so this route intentionally opts out of the
 * dev-only instant-navigation static-shell check.
 */
export const instant = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collection/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Piece not found" };
  const description = `${product.name} — ${product.tagline} A ${product.type.toLowerCase()} from the Plei Studio cutlery collection.`;
  return {
    title: product.name,
    description,
    alternates: { canonical: `/collection/${product.slug}` },
    openGraph: { title: `${product.name} · Plei Studio`, description, url: `/collection/${product.slug}` },
  };
}

/** Shown beside the lifestyle photo when a piece has only one. */
const BEAD_TRAY_DETAIL: ImageAsset = {
  src: photos.kits,
  alt: "A tray of amber, honey, orange and jade-green beads",
};

export default async function ProductPage({ params }: PageProps<"/collection/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product.slug, 3);
  const [, , inUse, styled = BEAD_TRAY_DETAIL] = product.images;

  return (
    <article>
      {/* breadcrumb */}
      <div className="shell pt-8">
        <nav aria-label="Breadcrumb">
          <ol className="eyebrow flex flex-wrap items-center gap-2 text-[0.7rem]">
            <li>
              <Link href="/collection" className="hover:underline hover:decoration-wavy hover:underline-offset-4">
                Collection
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>
      </div>

      {/* ── Gallery + introduction ── */}
      <section aria-labelledby="product-title" className="shell grid gap-12 pb-24 pt-8 lg:grid-cols-12 lg:gap-14">
        <div className="enter lg:col-span-7">
          <ProductGallery
            productName={product.name}
            labels={product.images.map((img, i) => img.label ?? `Image ${i + 1}`)}
            slides={product.images.map((img, i) => (
              <Photo key={i} image={img} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full" priority={i === 0} />
            ))}
            thumbs={product.images.map((img, i) => (
              <Photo key={i} image={{ ...img, alt: "" }} sizes="96px" className="h-full w-full" />
            ))}
          />
        </div>

        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <div className="enter flex flex-wrap items-center gap-3" style={{ "--d": "80ms" } as React.CSSProperties}>
            <span className="eyebrow rounded-full border-[1.5px] border-ink bg-paper px-3 py-1 text-[0.7rem]">
              No. {product.index} · {product.type}
            </span>
            {product.isPlaceholder && (
              <span className="stamp border-turquoise" title="Name & details to be confirmed — edit src/data/products.ts">
                details tbc
              </span>
            )}
          </div>

          <h1 id="product-title" className="enter mt-5 font-display text-[4.6rem] leading-[0.82] sm:text-[6rem]" style={{ "--d": "140ms" } as React.CSSProperties}>
            {product.name}
          </h1>
          <p className="enter mt-4 font-heading text-[2rem] leading-tight" style={{ "--d": "200ms" } as React.CSSProperties}>
            {product.tagline}
          </p>

          <div className="enter mt-8" style={{ "--d": "260ms" } as React.CSSProperties}>
            {product.description ? (
              <p className="text-[1.05rem] leading-relaxed">{product.description}</p>
            ) : (
              <PlaceholderCopy label="description to come">
                A short, expressive description of this piece will live here — what it&apos;s made of, how it feels in the
                hand and the little detail that makes it Plei.
              </PlaceholderCopy>
            )}
          </div>

          <div
            className="enter card-print relative mt-7 -rotate-1 bg-butter p-6 shadow-[var(--shadow-print)]"
            style={{ "--d": "320ms" } as React.CSSProperties}
          >
            <Tape className="-top-3 right-8 w-16" color="blush" rotate={8} />
            <p className="eyebrow text-[0.7rem]">if this piece were a person…</p>
            <p className="mt-3 font-heading text-[1.65rem] leading-snug">
              <Fillable value={product.personality} placeholder="…they'd be [personality to come]." />
            </p>
          </div>

          <div className="enter mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ "--d": "380ms" } as React.CSSProperties}>
            <ButtonLink href="/contact">Ask about this piece</ButtonLink>
            <ButtonLink href="/collection" variant="text">
              Back to the collection
            </ButtonLink>
          </div>
          <p className="enter mt-6 flex items-start gap-2 text-sm" style={{ "--d": "420ms" } as React.CSSProperties}>
            <Doodle name="heart" className="mt-0.5 h-4 w-4 shrink-0" fill="var(--color-blush)" strokeWidth={6} />
            Not available to buy online just yet — say hi and we&apos;ll tell you all about it.
          </p>
        </div>
      </section>

      {/* ── Details ── */}
      <ProductDetails details={product.details} name={product.name} />

      {/* ── In use ── */}
      <section aria-labelledby="in-use-title" className="py-24 lg:py-32">
        <div className="shell grid items-center gap-x-10 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:order-last lg:col-start-9">
            <SectionHeading id="in-use-title" eyebrow="in real life" title="Made for crumbs & chatter." size="md" />
            <p className="mt-6" data-reveal suppressHydrationWarning>
              {product.name} likes being used, not saved for later. Pair it with mismatched plates, second cups of tea and
              the people you like most.
            </p>
          </div>
          <div className="relative lg:col-span-5" data-reveal suppressHydrationWarning style={{ "--reveal-rotate": "-3deg" } as React.CSSProperties}>
            {inUse && <Photo image={inUse} sizes="(min-width: 1024px) 40vw, 100vw" className="card-print aspect-[4/5] -rotate-1 shadow-[var(--shadow-print)]" />}
            <p className="absolute -bottom-9 left-4 rotate-[-4deg] font-display text-[2rem] leading-none" aria-hidden="true">
              in its happy place
            </p>
          </div>
          <div className="relative lg:col-span-3 lg:mt-36" data-reveal suppressHydrationWarning style={{ "--d": "150ms" } as React.CSSProperties}>
            <Photo image={styled} sizes="(min-width: 1024px) 22vw, 100vw" className="card-print aspect-[3/4] rotate-2 shadow-[var(--shadow-print)]" />
            <Doodle name="sparkle" className="absolute -right-4 -top-5 h-10 w-10" fill="var(--color-turquoise)" strokeWidth={4} />
          </div>
        </div>
      </section>

      <InquiryCTA
        eyebrow={`curious about ${product.name.toLowerCase()}?`}
        title="Let's talk spoons (and forks)."
        body="Questions about this piece, gifting ideas or a collaboration in mind? Send us a note — we love a chat about the little things."
        cta="Ask about this piece"
        cloth={product.color === "oat" ? "turquoise" : product.color}
      />

      {/* ── Related ── */}
      <section aria-labelledby="related-title" className="pb-8 pt-16">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="related-title" eyebrow="keep exploring" title="You might also like" size="md" />
            <div data-reveal suppressHydrationWarning>
              <ButtonLink href="/collection" variant="secondary">
                All pieces
              </ButtonLink>
            </div>
          </div>
          <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
            {related.map((p, i) => (
              <li key={p.slug} className={i === 1 ? "lg:mt-10" : undefined}>
                <ProductCard product={p} index={i} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
