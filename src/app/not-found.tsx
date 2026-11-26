import type { Metadata } from "next";
import { Doodle } from "@/components/brand/Doodles";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <div className="relative">
        <p className="font-display text-[9rem] leading-[0.75] sm:text-[13rem]" aria-hidden="true">
          4
          <span className="inline-block -rotate-12">
            <Doodle name="smile" className="inline-block h-[0.72em] w-[0.72em] align-baseline" fill="var(--color-butter)" strokeWidth={3} />
          </span>
          4
        </p>
        <Doodle name="sparkle" className="absolute -right-8 top-2 h-10 w-10" fill="var(--color-turquoise)" strokeWidth={4} />
      </div>
      <h1 className="mt-8 font-heading text-5xl sm:text-6xl">Oops — this spoon fell off the table.</h1>
      <p className="mt-5 max-w-md">
        The page you&apos;re looking for has wandered off. Making mistakes is part of the fun, though — let&apos;s get you
        back somewhere cozy.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <ButtonLink href="/">Back home</ButtonLink>
        <ButtonLink href="/collection" variant="secondary">
          See the collection
        </ButtonLink>
      </div>
    </section>
  );
}
