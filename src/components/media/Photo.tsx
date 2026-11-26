import Image from "next/image";
import { SceneArt } from "@/components/art/SceneArt";
import { site } from "@/data/site";
import { cn } from "@/lib/brand";
import type { ImageAsset } from "@/lib/types";

type PhotoProps = {
  image: ImageAsset;
  /** Responsive `sizes` hint for next/image, e.g. "(min-width: 768px) 33vw, 100vw". */
  sizes: string;
  className?: string;
  /** Use the wide 16:10 variant of the placeholder art (flat-lays only). */
  wide?: boolean;
  /** Load eagerly with high priority (above-the-fold hero images). */
  priority?: boolean;
  /** Show the "photo to come" tag on placeholders. */
  tag?: boolean;
  tagPosition?: "bottom-left" | "top-right";
};

/**
 * Renders a real photo when `image.src` is set, otherwise an on-brand
 * illustrated placeholder (clearly tagged "photo to come").
 * The parent controls the aspect ratio via `className`.
 */
export function Photo({ image, sizes, className, wide, priority, tag = true, tagPosition = "bottom-left" }: PhotoProps) {
  // Callers may position the photo themselves (e.g. "absolute inset-0").
  const position = /\b(absolute|fixed)\b/.test(className ?? "") ? "" : "relative";
  if (image.src) {
    return (
      <div className={cn(position, "overflow-hidden bg-oat", className)}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          className="object-cover"
          {...(priority ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(position, "@container overflow-hidden", className)}
      role={image.alt ? "img" : undefined}
      aria-label={image.alt || undefined}
      aria-hidden={image.alt ? undefined : true}
      data-placeholder-photo
      title={image.art.note}
    >
      <SceneArt art={image.art} wide={wide} className="absolute inset-0 h-full w-full" />
      {site.showPlaceholderTags && tag && (
        <span
          className={cn(
            "stamp pointer-events-none absolute z-[1] whitespace-nowrap bg-paper/90 text-ink @max-[14rem]:px-1.5 @max-[14rem]:text-[0.52rem] @max-[14rem]:tracking-[0.08em]",
            tagPosition === "bottom-left" ? "bottom-2.5 left-2.5" : "top-2.5 right-2.5",
          )}
        >
          photo to come
        </span>
      )}
    </div>
  );
}
