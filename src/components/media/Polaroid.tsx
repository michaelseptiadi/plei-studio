import { Tape } from "@/components/brand/Sticker";
import { cn } from "@/lib/brand";
import type { BrandColor, ImageAsset } from "@/lib/types";
import { Photo } from "./Photo";

/** A printed photo with a white border, optional washi tape and a hand-written caption. */
export function Polaroid({
  image,
  caption,
  sizes,
  aspect = "aspect-[4/5]",
  tape,
  tapeRotate = -5,
  className,
  priority,
  tag,
  tagPosition,
}: {
  image: ImageAsset;
  caption?: string;
  sizes: string;
  aspect?: string;
  tape?: BrandColor;
  tapeRotate?: number;
  className?: string;
  priority?: boolean;
  tag?: boolean;
  tagPosition?: "bottom-left" | "top-right";
}) {
  return (
    <figure className={cn("polaroid @container relative", className)}>
      {tape && <Tape className="-top-3 left-1/2 -ml-[3.25rem]" color={tape} rotate={tapeRotate} />}
      <Photo image={image} sizes={sizes} className={cn("border-[1.5px] border-ink/80", aspect)} priority={priority} tag={tag} tagPosition={tagPosition} />
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-[0.6rem] truncate px-2 text-center font-display text-[clamp(1.05rem,10.5cqw,1.75rem)] leading-none">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
