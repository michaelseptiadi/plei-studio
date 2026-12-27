import { cn } from "@/lib/brand";

type SectionHeadingProps = {
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  /** Heading level — use "h1" for page heroes. */
  as?: "h1" | "h2" | "h3";
  size?: "md" | "lg" | "xl";
  className?: string;
  id?: string;
};

const SIZE = {
  md: "text-[1.8rem] sm:text-[2.2rem]",
  lg: "text-[2.1rem] sm:text-[2.8rem] lg:text-[3.2rem]",
  xl: "text-[2.5rem] sm:text-[3.4rem] lg:text-[4.2rem]",
};

/** Handwritten title set left, like the catalogue's "The Bead library", + optional intro line (body font). */
export function SectionHeading({ title, intro, align = "left", as: Tag = "h2", size = "lg", className, id }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)} data-reveal suppressHydrationWarning>
      <Tag id={id} className={cn("font-heading leading-[1.35]", SIZE[size])}>
        {title}
      </Tag>
      {intro && <div className={cn("mt-4 max-w-xl text-[1rem] leading-relaxed sm:text-[1.05rem]", align === "center" && "mx-auto")}>{intro}</div>}
    </div>
  );
}
