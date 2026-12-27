import type { Metadata } from "next";
import { BeadPreview } from "@/components/sections/BeadPreview";
import { CutleryGrid } from "@/components/sections/CutleryGrid";
import { InquiryCTA } from "@/components/sections/InquiryCTA";
import { whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "The Cutlery Collection",
  description:
    "The Plei Studio cutlery collection: forks, spoons, butter knives and a beer opener with colorful beaded handles.",
  alternates: { canonical: "/collection" },
  openGraph: { title: "The Cutlery Collection · Plei Studio", url: "/collection" },
};

const STEPS = ["Find your favourite piece.", "Pick beads from the bead library.", "Send us both on WhatsApp."];

export default function CollectionPage() {
  return (
    <>
      <CutleryGrid />

      {/* ── How it comes together ── */}
      <section aria-labelledby="steps-title" className="section">
        <div className="shell">
          <h2 id="steps-title" className="sr-only">
            How to ask for a piece
          </h2>
          <ol className="grid border-y border-ink/15 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <li
                key={s}
                className="flex items-baseline gap-4 border-ink/15 py-6 not-last:border-b sm:block sm:px-6 sm:py-9 sm:text-center sm:not-last:border-b-0 sm:not-last:border-r"
                data-reveal
                suppressHydrationWarning
                style={{ "--d": `${i * 80}ms` } as React.CSSProperties}
              >
                <span className="font-display text-[1.6rem] leading-none sm:text-[2rem]" aria-hidden="true">
                  {i + 1}
                </span>
                <p className="sm:mt-4">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <BeadPreview />

      <InquiryCTA
        title="Found your favourite?"
        cta="Ask about a piece"
        href={whatsappLink("Hi Plei Studio! I'd love to ask about a piece from the cutlery collection.")}
      />
    </>
  );
}
