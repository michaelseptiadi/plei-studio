import Image from "next/image";
import { cn } from "@/lib/brand";
import type { ImageAsset } from "@/lib/types";

type PhotoProps = {
  image: ImageAsset;
  /** Responsive `sizes` hint for next/image, e.g. "(min-width: 768px) 33vw, 100vw". */
  sizes: string;
  className?: string;
  /** Load eagerly with high priority (above-the-fold images). */
  priority?: boolean;
  /** Extra classes for the <img> itself (e.g. hover zoom). */
  imgClassName?: string;
};

/**
 * Responsive, optimised photo that fills its frame (object-cover).
 * The parent controls the aspect ratio and corner radius via `className`.
 * If `image.src` is missing, a neutral "photo to come" frame is shown.
 */
export function Photo({ image, sizes, className, priority, imgClassName }: PhotoProps) {
  // Callers may position the photo themselves (e.g. "absolute inset-0").
  const position = /\b(absolute|fixed)\b/.test(className ?? "") ? "" : "relative";

  if (!image.src) {
    return (
      <div
        className={cn(position, "grid place-items-center overflow-hidden bg-oat", className)}
        role={image.alt ? "img" : undefined}
        aria-label={image.alt || undefined}
        title="Photo to come: add it in src/data/photos.ts"
      >
        <span className="pill bg-paper">photo to come</span>
      </div>
    );
  }

  const isStatic = typeof image.src !== "string";
  return (
    <div className={cn(position, "overflow-hidden bg-oat", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        placeholder={isStatic ? "blur" : "empty"}
        className={cn("object-cover", imgClassName)}
        style={image.focus ? { objectPosition: image.focus } : undefined}
        {...(priority ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
      />
    </div>
  );
}
