import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProductDetails as Details } from "@/lib/types";

const TBC = "to be confirmed";

function Value({ value }: { value: string | string[] | null }) {
  if (value === null || (Array.isArray(value) && value.length === 0)) {
    return (
      <span className="fillable" title="Placeholder: add this detail in src/data/products.ts">
        {TBC}
      </span>
    );
  }
  if (Array.isArray(value)) {
    return (
      <ul className="list-disc space-y-1 pl-5 marker:text-ink/40">
        {value.map((v) => (
          <li key={v}>{v}</li>
        ))}
      </ul>
    );
  }
  return <>{value}</>;
}

/** Product specifications. Missing values show "to be confirmed". */
export function ProductDetails({ details }: { details: Details }) {
  const rows: Array<{ label: string; value: string | string[] | null }> = [
    { label: "Material", value: details.material },
    { label: "Dimensions", value: details.dimensions },
    { label: "Colors", value: details.colors },
    { label: "Features", value: details.features },
    { label: "Care", value: details.care },
  ];
  const missing = rows.some((r) => r.value === null);

  return (
    <section aria-labelledby="details-title" className="bg-oat py-20 lg:py-28">
      <div className="shell grid gap-x-12 gap-y-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-4">
          <SectionHeading
            id="details-title"
            eyebrow="the details"
            title="Good to know"
            size="md"
            intro={
              missing
                ? "Specs coming soon."
                : undefined
            }
          />
        </div>

        <div className="lg:col-span-7 lg:col-start-6" data-reveal suppressHydrationWarning>
          <div className="frame bg-paper px-6 py-2 sm:px-9">
            <dl>
              {rows.map((r) => (
                <div key={r.label} className="grid gap-1 border-b border-dashed border-ink/30 py-5 last:border-b-0 sm:grid-cols-[10rem_1fr] sm:gap-6">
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
