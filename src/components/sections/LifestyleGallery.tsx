import { Photo } from "@/components/media/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { moments } from "@/data/content";
import { cn } from "@/lib/brand";

// One tall feature image + four supporting moments.
const LAYOUT = [
  { cell: "col-span-2 lg:col-span-6 lg:row-span-2", aspect: "aspect-[4/5] lg:aspect-auto lg:flex-1", sizes: "(min-width: 1024px) 45vw, 100vw" },
  { cell: "lg:col-span-3", aspect: "aspect-[3/4]", sizes: "(min-width: 1024px) 22vw, 50vw" },
  { cell: "lg:col-span-3", aspect: "aspect-[3/4]", sizes: "(min-width: 1024px) 22vw, 50vw" },
  { cell: "lg:col-span-3", aspect: "aspect-[3/4]", sizes: "(min-width: 1024px) 22vw, 50vw" },
  { cell: "lg:col-span-3", aspect: "aspect-[3/4]", sizes: "(min-width: 1024px) 22vw, 50vw" },
];

export function LifestyleGallery() {
  return (
    <section aria-labelledby="moments-title" className="section">
      <div className="shell">
        <SectionHeading
          id="moments-title"
          eyebrow="around the table"
          title={
            <>
              Moments, <span className="highlight [--hl:var(--color-blush)]">not just meals.</span>
            </>
          }
          intro="Our beaded cutlery at home: in a bowl, on the table, fresh off the bead tray."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-12">
          {moments.map((m, i) => {
            const l = LAYOUT[i % LAYOUT.length];
            return (
              <figure
                key={m.caption}
                className={cn("flex flex-col", l.cell)}
                data-reveal
                suppressHydrationWarning
                style={{ "--d": `${(i % 3) * 80}ms` } as React.CSSProperties}
              >
                <Photo image={m.image} sizes={l.sizes} className={cn("frame", l.aspect)} />
                <figcaption className="mt-2 font-display text-[1.7rem] leading-none sm:text-[1.9rem]">{m.caption}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
