import type { Metadata } from "next";
import { BeadBuilder } from "@/components/beads/BeadBuilder";
import { beads } from "@/data/beads";
import { beadNote } from "@/data/content";

export const metadata: Metadata = {
  title: "The Bead Library",
  description: `All ${beads.length} beads in the Plei Studio bead library, each with its code. Try them on a fork, spoon, knife or opener and send us your pick.`,
  alternates: { canonical: "/beads" },
  openGraph: { title: "The Bead Library · Plei Studio", url: "/beads" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** Every bead from the catalogue's bead library pages, with the bead builder to try them on a piece. */
export default function BeadLibraryPage() {
  return (
    <section aria-labelledby="beads-title" className="section pt-10 sm:pt-14 lg:pt-16">
      <div className="shell">
        <h1 id="beads-title" className="enter font-display text-[clamp(2.6rem,6.2vw,5rem)] leading-[1.25]" style={d(0)}>
          The Bead library
        </h1>
        <p className="enter mt-5 max-w-[40rem] text-[1rem] leading-relaxed sm:text-[1.05rem]" style={d(80)}>
          Tap beads to try them on a handle, then send us your pick.
        </p>
        <p className="enter mt-2 max-w-[40rem] text-[0.85rem] leading-relaxed text-ink/70" style={d(80)}>
          {beadNote}
        </p>

        <BeadBuilder />
      </div>
    </section>
  );
}
