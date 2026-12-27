import { Photo } from "@/components/media/Photo";
import type { Bead } from "@/lib/types";

/** A bead as it appears in the catalogue's bead library: square photo, code centered underneath. */
export function BeadTile({ bead, sizes, index = 0 }: { bead: Bead; sizes: string; index?: number }) {
  return (
    <figure data-reveal suppressHydrationWarning style={{ "--d": `${(index % 3) * 60}ms` } as React.CSSProperties}>
      <Photo image={bead.image} sizes={sizes} className="aspect-square" />
      <figcaption className="caption whitespace-nowrap">{bead.code}</figcaption>
    </figure>
  );
}
