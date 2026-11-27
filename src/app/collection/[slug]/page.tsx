import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/media/Photo";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductDetails } from "@/components/product/ProductDetails";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ButtonLink } from "@/components/ui/Button";
import { Fillable } from "@/components/ui/Fillable";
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
  const description = `${product.name}: a ${product.type.toLowerCase()} with a handle of ${product.beads}. ${product.tagline}`;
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
  label: "Fresh off the bead tray",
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
              <Link href="/collection" className="underline-offset-4 hover:underline">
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
            <span className="eyebrow rounded-full border-[1.5px] border-ink px-3 py-1 text-[0.7rem]">
              No. {product.index} · {product.type}
            </span>
            {product.isPlaceholder && (
              <span className="pill" title="Name & details to be confirmed: edit src/data/products.ts">
                details tbc
              </span>
            )}
          </div>

          <h1 id="product-title" className="enter mt-5 font-display text-[4.4rem] leading-[0.85] sm:text-[5.6rem]" style={{ "--d": "140ms" } as React.CSSProperties}>
            {product.name}
          </h1>
          <p className="enter mt-4 font-heading text-[1.9rem] leading-tight" style={{ "--d": "200ms" } as React.CSSProperties}>
            {product.tagline}
          </p>

          <div className="enter mt-8" style={{ "--d": "260ms" } as React.CSSProperties}>
            <p className="text-[1.05rem] leading-relaxed">
              {product.description ??
                `A ${product.type.toLowerCase()} with a handle of ${product.beads}. One of ${products.length} pieces in the Plei Studio collection.`}
            </p>
          </div>

          <div className="enter frame mt-6 bg-butter p-6" style={{ "--d": "320ms" } as React.CSSProperties}>
            <p className="eyebrow text-[0.7rem]">if this piece were a person…</p>
            <p className="mt-3 font-heading text-[1.65rem] leading-snug">
              <Fillable value={product.personality} placeholder="…they'd be [personality to come]." />
            </p>
          </div>

          <div className="enter mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ "--d": "380ms" } as React.CSSProperties}>
            <ButtonLink href="/contact">Ask about this piece</ButtonLink>
            <ButtonLink href="/collection" variant="text" arrow={false}>
              Back to the collection
            </ButtonLink>
          </div>
          <p className="enter mt-6 text-sm" style={{ "--d": "420ms" } as React.CSSProperties}>
            Not for sale online yet. Just say hi.
          </p>
        </div>
      </section>

      {/* ── Details ── */}
      <ProductDetails details={product.details} />

      {/* ── In use ── */}
      <section aria-labelledby="in-use-title" className="section">
        <div className="shell grid items-end gap-x-6 gap-y-12 lg:grid-cols-12">
          <div className="self-center lg:order-last lg:col-span-4 lg:col-start-9">
            <SectionHeading id="in-use-title" eyebrow="in real life" title="Made for crumbs & chatter." size="md" />
          </div>
          <div className="grid grid-cols-5 items-end gap-4 lg:col-span-7" data-reveal suppressHydrationWarning>
            {inUse && (
              <figure className="col-span-3 -rotate-1">
                <Photo image={inUse} sizes="(min-width: 1024px) 34vw, 60vw" className="frame aspect-[4/5]" />
                <figcaption className="mt-2 font-display text-[1.8rem] leading-none">in its happy place</figcaption>
              </figure>
            )}
            <figure className="col-span-2 rotate-2">
              <Photo image={styled} sizes="(min-width: 1024px) 22vw, 40vw" className="frame aspect-[3/4]" />
              {styled.label && <figcaption className="mt-2 font-display text-[1.8rem] leading-none">{styled.label.toLowerCase()}</figcaption>}
            </figure>
          </div>
        </div>
      </section>

      {/* ── Related ── */}
      <section aria-labelledby="related-title" className="section">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="related-title" eyebrow="keep exploring" title="You might also like" size="md" />
            <ButtonLink href="/collection" variant="secondary">
              All pieces
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
            {related.map((p, i) => (
              <li key={p.slug}>
                <ProductCard product={p} index={i} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
