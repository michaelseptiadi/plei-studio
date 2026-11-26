"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Doodle } from "@/components/brand/Doodles";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <Doodle name="swirl" className="h-16 w-32 text-turquoise" strokeWidth={3} />
      <h1 className="mt-6 font-heading text-5xl sm:text-6xl">Well, that was a happy little mistake.</h1>
      <p className="mt-5 max-w-md">Something went wrong while setting this table. Give it another go?</p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={reset}
          className="rounded-full border-[1.5px] border-ink bg-ink px-6 py-3.5 font-bold text-paper transition-[translate,box-shadow] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[var(--shadow-print-turquoise)]"
        >
          Try again
        </button>
        <Link href="/" className="rounded-full border-[1.5px] border-ink bg-paper px-6 py-3.5 font-bold hover:bg-butter">
          Back home
        </Link>
      </div>
    </section>
  );
}
