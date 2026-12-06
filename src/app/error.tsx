"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <h1 className="font-heading text-[2.1rem] leading-[1.35] sm:text-[2.6rem]">Well, that was a happy little mistake.</h1>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={reset}
          className="rounded-full border border-ink bg-ink px-6 py-3.5 font-bold text-paper transition-colors hover:bg-paper hover:text-ink"
        >
          Try again
        </button>
        <Link href="/" className="rounded-full border border-ink px-6 py-3.5 font-bold transition-colors hover:bg-ink hover:text-paper">
          Back home
        </Link>
      </div>
    </section>
  );
}
