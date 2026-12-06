import Link from "next/link";
import { Photo } from "@/components/media/Photo";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import { offerings } from "@/data/content";
import { products } from "@/data/products";
import { whatsappLink } from "@/data/site";
import { cn } from "@/lib/brand";
import type { BrandColor, ImageAsset } from "@/lib/types";

type Way = { label: string; note: string; href: string; external: boolean; image: ImageAsset; color: BrandColor };

const CUTLERY = [
  { type: "Spoon", label: "Spoons", color: "turquoise" },
  { type: "Fork", label: "Forks", color: "butter" },
  { type: "Knife", label: "Knives", color: "blush" },
] as const;

/** Row fill on hover / keyboard focus (literal classes so Tailwind can see them). */
const FILL: Partial<Record<BrandColor, string>> = {
  turquoise: "hover:bg-turquoise focus-visible:bg-turquoise",
  butter: "hover:bg-butter focus-visible:bg-butter",
  blush: "hover:bg-blush focus-visible:bg-blush",
  sage: "hover:bg-sage focus-visible:bg-sage",
};

/**
 * Two menu columns divided by ink lines: the cutlery to take home (to the
 * collection, or straight to the piece when there is only one), and everything
 * else Plei does (each row opens WhatsApp with a message ready).
 *
 * Hovering a row (or focusing it with the keyboard) fills it with its color and
 * pops a larger, tilted photo out next to its arrow. The pop-out only appears
 * on wide screens with a mouse (narrower rows have no room beside the text), so
 * touch screens and smaller windows just get the color fill.
 */
export function WaysToPlei() {
  const takeHome: Way[] = CUTLERY.flatMap(({ type, label, color }) => {
    const pieces = products.filter((p) => p.type === type);
    if (pieces.length === 0) return [];
    return [
      {
        label,
        note: `${pieces.length} in the collection`,
        href: pieces.length === 1 ? `/collection/${pieces[0].slug}` : "/collection",
        external: false,
        image: pieces[0].images[0],
        color,
      },
    ];
  });

  const more: Way[] = offerings.map((o) => ({
    label: o.title,
    note: o.body,
    href: whatsappLink(o.message),
    external: true,
    image: o.image,
    color: o.color,
  }));

  const columns = [
    { id: "ways-home", title: "Take one home", ways: takeHome },
    { id: "ways-more", title: "Make it, gift it, meet us", ways: more },
  ];

  return (
    <section aria-labelledby="ways-title" className="pb-16 lg:pb-24">
      <div className="shell">
        <h2 id="ways-title" className="font-heading text-[1.7rem] leading-[1.4] sm:text-[2.1rem]">
          Ways to plei
        </h2>
        <p className="mt-2 text-[0.95rem]">Take a piece home, or make one yourself.</p>

        <div className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {columns.map((col) => (
            <div key={col.id}>
              <h3 id={col.id} className="eyebrow border-b-[1.5px] border-ink pb-3">
                {col.title}
              </h3>
              <ul aria-labelledby={col.id}>
                {col.ways.map((w, i) => {
                  const inner = (
                    <>
                      {/* Decorative: the name says what the row is */}
                      <Photo
                        image={{ ...w.image, alt: "" }}
                        sizes="64px"
                        className="h-14 w-14 shrink-0 rounded-full border-[1.5px] border-ink sm:h-16 sm:w-16"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[1rem] font-bold leading-snug sm:text-[1.05rem]">{w.label}</span>
                        <span className="mt-1 block text-[0.82rem] leading-snug text-ink/70 group-hover:text-ink group-focus-visible:text-ink">
                          {w.note}
                        </span>
                      </span>

                      {/* Pop-out photo: wide screens with a mouse only, where it fits between the text and the arrow */}
                      <span
                        className={cn(
                          "pointer-events-none absolute right-12 top-1/2 z-20 hidden w-28 -translate-y-1/2 scale-75 opacity-0 transition-[opacity,scale,rotate] duration-300 ease-[var(--ease-bouncy)] xl:[@media(hover:hover)]:block",
                          "group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100",
                          i % 2 === 0 ? "rotate-0 group-hover:rotate-[6deg] group-focus-visible:rotate-[6deg]" : "rotate-0 group-hover:-rotate-[5deg] group-focus-visible:-rotate-[5deg]",
                        )}
                        aria-hidden="true"
                      >
                        <Photo
                          image={{ ...w.image, alt: "" }}
                          sizes="112px"
                          className="aspect-[4/5] rounded-2xl border-[1.5px] border-ink shadow-[var(--shadow-pop)]"
                        />
                      </span>

                      <span className="relative z-30 grid h-9 w-9 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-paper transition-colors duration-200 group-hover:bg-ink group-hover:text-paper group-focus-visible:bg-ink group-focus-visible:text-paper">
                        <ArrowUpRight />
                      </span>
                    </>
                  );
                  const cls = cn(
                    "group relative flex items-center gap-4 rounded-2xl border-b border-ink/20 px-3 py-4 transition-[background-color,border-color] duration-200 hover:border-transparent focus-visible:border-transparent focus-visible:outline-offset-2 sm:gap-5",
                    FILL[w.color] ?? FILL.turquoise,
                  );
                  return (
                    <li key={w.label}>
                      {w.external ? (
                        <a href={w.href} target="_blank" rel="noopener noreferrer" className={cls}>
                          {inner}
                          <span className="sr-only">{" (opens WhatsApp in a new tab)"}</span>
                        </a>
                      ) : (
                        <Link href={w.href} className={cls}>
                          {inner}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
