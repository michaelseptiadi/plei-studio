import type { Metadata } from "next";
import { Photo } from "@/components/media/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { PlaceholderCopy } from "@/components/ui/Fillable";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brandPerson, heroImages, pillars, tableRules } from "@/data/content";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Plei Studio is a playful, nostalgia-inspired creative clubhouse celebrating self-expression and the joy of making imperfectly beautiful things.",
  alternates: { canonical: "/our-story" },
  openGraph: { title: "Our Story · Plei Studio", url: "/our-story" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const heroPhotos = [
  { image: heroImages.storyB, caption: "bead by bead" },
  { image: heroImages.storyA, caption: "set the table" },
  { image: heroImages.storyC, caption: "happy little mess" },
];

export default function OurStoryPage() {
  return (
    <>
      {/* ── Story hero ── */}
      <section aria-labelledby="story-title" className="section pt-10 sm:pt-14 lg:pt-16">
        <div className="shell">
          <h1 id="story-title" className="enter font-display text-[clamp(2.6rem,6.2vw,5rem)] leading-[1.25]" style={d(0)}>
            Hello, we&apos;re Plei.
          </h1>
          <p className="enter mt-5 max-w-xl text-[1rem] leading-relaxed sm:text-[1.1rem]" style={d(80)}>
            A playful creative clubhouse, now making beaded cutlery for everyday tables.
          </p>

          <ul className="enter mt-12 grid grid-cols-3 gap-3 sm:gap-8 lg:mt-16 lg:gap-12" style={d(160)}>
            {heroPhotos.map((p, i) => (
              <li key={p.caption}>
                <figure>
                  <Photo image={p.image} sizes="(min-width: 1280px) 380px, 32vw" className="aspect-square" priority={i === 1} />
                  <figcaption className="caption text-[0.78rem] sm:text-[1rem]">{p.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── The beginning ── */}
      <section aria-labelledby="beginning-title" className="section">
        <div className="shell">
          <div className="grid items-start gap-x-14 gap-y-8 border-t border-ink/15 pt-16 sm:pt-20 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading id="beginning-title" title="The beginning" size="md" />
            </div>
            <div className="space-y-8 lg:col-span-7 lg:col-start-6" data-reveal suppressHydrationWarning>
              <p className="font-heading text-[1.45rem] leading-[1.5] sm:text-[1.7rem]">
                Hands-on experiences, self-expression and the joy of making imperfectly beautiful things.
              </p>
              <PlaceholderCopy label="origin story to come">Our origin story will go here.</PlaceholderCopy>
            </div>
          </div>
        </div>
      </section>

      {/* ── Philosophy ── */}
      <section aria-labelledby="philosophy-title" className="section">
        <div className="shell">
          <SectionHeading id="philosophy-title" title="Four little beliefs" />
          <ol className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-x-10">
            {pillars.map((p, i) => (
              <li
                key={p.title}
                className="border-t border-ink/15 py-8"
                data-reveal
                suppressHydrationWarning
                style={d(i * 70)}
              >
                <span className="font-display text-[1.6rem] leading-none" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="mt-5 font-heading text-[1.35rem] leading-[1.4]">{p.title}</h3>
                <p className="mt-2 text-[0.95rem]">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── The Plei personality ── */}
      <section aria-labelledby="personality-title" className="bg-turquoise py-20 lg:py-28">
        <div className="shell grid items-start gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal suppressHydrationWarning>
            <h2 id="personality-title" className="font-heading text-[2.1rem] leading-[1.3] sm:text-[2.8rem]">
              If Plei Studio were a person…
            </h2>
            <blockquote className="mt-7 max-w-[36rem] text-[1.05rem] leading-relaxed">
              <p>“{brandPerson}”</p>
            </blockquote>
          </div>

          <div className="lg:col-span-4 lg:col-start-9" data-reveal suppressHydrationWarning style={d(100)}>
            <h3 className="font-heading text-[1.7rem] leading-[1.3]">Table rules</h3>
            <ol className="mt-4 border-t border-ink/25">
              {tableRules.map((r, i) => (
                <li key={r} className="flex gap-3 border-b border-ink/25 py-3.5">
                  <span>{i + 1}.</span>
                  <span>{r}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── Discover the collection ── */}
      <section aria-labelledby="discover-title" className="section">
        <div className="shell grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-6" data-reveal suppressHydrationWarning>
            <Photo image={heroImages.handles} sizes="(min-width: 1024px) 46vw, 100vw" className="aspect-square" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionHeading id="discover-title" title="Discover the collection" size="md" />
            <div className="mt-8">
              <ButtonLink href="/collection">See the collection</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
