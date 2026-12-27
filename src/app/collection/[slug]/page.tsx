import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/media/Photo";
import { ProductCard } from "@/components/product/ProductCard";
import { BeadPreview } from "@/components/sections/BeadPreview";
import { ButtonLink } from "@/components/ui/Button";
import { getProduct, getRelatedProducts, products } from "@/data/products";
import { whatsappLink } from "@/data/site";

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
  const description = `${product.name} by Plei Studio. ${product.line}`;
  return {
    title: product.name,
    description,
    alternates: { canonical: `/collection/${product.slug}` },
    openGraph: { title: `${product.name} · Plei Studio`, description, url: `/collection/${product.slug}` },
  };
}

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default async function ProductPage({ params }: PageProps<"/collection/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product.slug, 3);

  return (
    <article>
      <div className="shell pt-8 lg:pt-10">
        <nav aria-label="Breadcrumb">
          <ol className="eyebrow flex flex-wrap items-center gap-2 text-[0.7rem] font-normal">
            <li>
              <Link href="/collection" className="underline-offset-4 hover:underline">
                The cutlery collection
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>
      </div>

      {/* ── Photo + introduction ── */}
      <section aria-labelledby="product-title" className="section shell grid items-center gap-x-16 gap-y-10 pt-8 lg:grid-cols-12">
        <div className="enter lg:col-span-6">
          <Photo image={product.image} sizes="(min-width: 1024px) 46vw, 100vw" className="aspect-square" priority />
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <h1 id="product-title" className="enter font-display text-[2.8rem] leading-[1.25] sm:text-[3.8rem]" style={d(80)}>
            {product.name}
          </h1>
          <p className="enter mt-5 text-[1.05rem] leading-relaxed" style={d(140)}>
            {product.line}
          </p>
          <p className="enter mt-2 text-[1.05rem] leading-relaxed" style={d(180)}>
            Pick your beads from the{" "}
            <Link href="/beads" className="underline decoration-ink/40 underline-offset-4 hover:decoration-ink">
              bead library
            </Link>
            .
          </p>

          <div className="enter mt-9 flex flex-wrap items-center gap-4" style={d(240)}>
            <ButtonLink href={whatsappLink(`Hi Plei Studio! I'd love to ask about the ${product.name}.`)} external>
              Ask about this piece
            </ButtonLink>
            <ButtonLink href={`/beads?piece=${product.slug}`} variant="secondary" arrow={false}>
              Try beads on it
            </ButtonLink>
          </div>
          <p className="enter mt-4 text-sm text-ink/70" style={d(240)}>
            Opens a chat with us on WhatsApp.
          </p>
        </div>
      </section>

      <BeadPreview title="Pick your beads" />

      {/* ── More pieces ── */}
      <section aria-labelledby="related-title" className="section">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="related-title" className="font-heading text-[2.1rem] leading-[1.3] sm:text-[2.8rem]" data-reveal suppressHydrationWarning>
              More from the collection
            </h2>
            <ButtonLink href="/collection" variant="text">
              All {products.length} pieces
            </ButtonLink>
          </div>
          <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-8 lg:mt-11 lg:grid-cols-3 lg:gap-x-12">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} sizes="(min-width: 1024px) 28vw, 50vw" className={i === 2 ? "hidden lg:block" : undefined} />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
