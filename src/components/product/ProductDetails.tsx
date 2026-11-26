import { Doodle } from "@/components/brand/Doodles";
import { Tape } from "@/components/brand/Sticker";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProductDetails as Details } from "@/lib/types";

const TBC = "to be confirmed";

function Value({ value }: { value: string | string[] | null }) {
  if (value === null || (Array.isArray(value) && value.length === 0)) {
    return (
      <span className="fillable" title="Placeholder — add this detail in src/data/products.ts">
        {TBC}
      </span>
    );
  }
  if (Array.isArray(value)) {
    return (
      <ul className="space-y-1.5">
        {value.map((v) => (
          <li key={v} className="flex gap-2">
            <Doodle name="check" className="mt-1.5 h-3 w-3.5 shrink-0 text-leaf" strokeWidth={6} />
            {v}
          </li>
        ))}
      </ul>
    );
  }
  return <>{value}</>;
}

/** Spec sheet styled like a vintage product label. Missing values show "to be confirmed". */
export function ProductDetails({ details, name }: { details: Details; name: string }) {
  const rows: Array<{ label: string; value: string | string[] | null }> = [
    { label: "Material", value: details.material },
    { label: "Dimensions", value: details.dimensions },
    { label: "Colors", value: details.colors },
    { label: "Features", value: details.features },
    { label: "Care", value: details.care },
  ];
  const missing = rows.some((r) => r.value === null);

  return (
    <section aria-labelledby="details-title" className="edge-wobble-y bg-oat py-24 lg:py-28">
      <div className="shell grid gap-x-12 gap-y-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-4">
          <SectionHeading
            id="details-title"
            eyebrow="the details"
            title="Good to know"
            size="md"
            intro={
              missing
                ? `Specifications for ${name} are being finalised. Anything marked “to be confirmed” will be filled in soon.`
                : `Everything you'd want to know about ${name} before it joins your table.`
            }
          />
        </div>

        <div className="lg:col-span-7 lg:col-start-6" data-reveal suppressHydrationWarning style={{ "--reveal-rotate": "2deg" } as React.CSSProperties}>
          <div className="card-print relative rotate-[0.6deg] bg-paper px-6 py-4 shadow-[var(--shadow-print-lg)] sm:px-10 sm:py-6">
            <Tape className="-top-3 left-10" color="turquoise" rotate={-4} />
            <p className="flex items-center justify-between border-b-[1.5px] border-ink pb-3 pt-3">
              <span className="font-display text-3xl leading-none">{name}</span>
              <span className="eyebrow text-[0.66rem]">spec sheet</span>
            </p>
            <dl>
              {rows.map((r) => (
                <div key={r.label} className="grid gap-1 border-b border-dashed border-ink/40 py-4 last:border-b-0 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="eyebrow pt-0.5 text-[0.7rem]">{r.label}</dt>
                  <dd>
                    <Value value={r.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
