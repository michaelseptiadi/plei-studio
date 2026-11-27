import { Doodle } from "@/components/brand/Doodles";
import { Photo } from "@/components/media/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { moments } from "@/data/content";
import { cn } from "@/lib/brand";

// Editorial layout: one tall feature image + four supporting moments.
const LAYOUT = [
  { cell: "col-span-2 lg:col-span-6 lg:row-span-2", aspect: "aspect-[4/5] lg:aspect-auto lg:h-full", tilt: -1, sizes: "(min-width: 1024px) 45vw, 100vw" },
  { cell: "lg:col-span-3 lg:mt-10", aspect: "aspect-[3/4]", tilt: 1.5, sizes: "(min-width: 1024px) 22vw, 50vw" },
  { cell: "lg:col-span-3", aspect: "aspect-[3/4]", tilt: -1.5, sizes: "(min-width: 1024px) 22vw, 50vw" },
  { cell: "lg:col-span-3", aspect: "aspect-[3/4]", tilt: -1, sizes: "(min-width: 1024px) 22vw, 50vw" },
  { cell: "lg:col-span-3", aspect: "aspect-[3/4]", tilt: 1.2, sizes: "(min-width: 1024px) 22vw, 50vw" },
];

export function LifestyleGallery() {
  return (
    <section aria-labelledby="moments-title" className="py-24 lg:py-32">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="moments-title"
            className="lg:col-span-7"
            eyebrow="around the table"
            title="Moments, not just meals."
          />
          <p className="max-w-md lg:col-span-4 lg:col-start-9" data-reveal suppressHydrationWarning>
            Fresh off the bead tray, tucked into a little bowl or lined up for dinner — this is where our pieces like to
            live.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-7">
          {moments.map((m, i) => {
            const l = LAYOUT[i % LAYOUT.length];
            return (
              <figure
                key={m.caption}
                className={cn("group relative flex flex-col", l.cell)}
                data-reveal suppressHydrationWarning
                style={{ "--d": `${(i % 3) * 110}ms` } as React.CSSProperties}
              >
                <div
                  className="relative flex-1 rotate-[var(--tilt)] transition-[rotate] duration-500 ease-[var(--ease-bouncy)] group-hover:rotate-0"
                  style={{ "--tilt": `${l.tilt}deg` } as React.CSSProperties}
                >
                  <Photo image={m.image} sizes={l.sizes} className={cn("card-print h-full", l.aspect)} />
                </div>
                <figcaption className="mt-3 flex items-center gap-2 pl-1 font-display text-[1.7rem] leading-none sm:text-[2rem]">
                  <Doodle name="arrow" className="h-5 w-9 -scale-y-100 rotate-[200deg] text-turquoise" strokeWidth={4} />
                  {m.caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
