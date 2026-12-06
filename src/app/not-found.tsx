import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-display text-[7.2rem] leading-[0.9] sm:text-[9.6rem]" aria-hidden="true">
        404
      </p>
      <h1 className="mt-6 font-heading text-[2.1rem] leading-[1.35] sm:text-[2.6rem]">Oops, this spoon fell off the table.</h1>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <ButtonLink href="/">Back home</ButtonLink>
        <ButtonLink href="/collection" variant="secondary">
          See the collection
        </ButtonLink>
      </div>
    </section>
  );
}
