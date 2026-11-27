"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { mainNav, site } from "@/data/site";

/**
 * Mobile navigation built on the native <dialog> element:
 * focus is trapped while open, Esc closes it, and the page behind is inert.
 */
export function MobileNav() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setOpen(false);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  // Lock page scroll while the menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // Close automatically if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 48rem)");
    const onChange = () => mq.matches && close();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [close]);

  return (
    <>
      <button
        type="button"
        className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-ink/20 px-4 py-2.5 md:hidden"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => {
          dialogRef.current?.showModal();
          setOpen(true);
        }}
      >
        Menu
        <svg viewBox="0 0 24 16" className="h-3.5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M2 3h20M2 8h20M2 13h20" />
        </svg>
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label="Site menu"
        className="menu-dialog m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto border-0 bg-paper p-0 text-ink backdrop:bg-ink/30 md:hidden"
      >
        <div className="shell flex min-h-full flex-col pb-10">
          <div className="flex h-[4.5rem] items-center justify-between">
            <Link href="/" onClick={close} className="w-[9.5rem]" aria-label="Plei Studio home">
              <Logo boxed />
            </Link>
            <button
              type="button"
              onClick={close}
              className="eyebrow inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2.5"
              autoFocus
            >
              Close
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M2.5 2.5l11 11M13.5 2.5l-11 11" />
              </svg>
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-8">
            <ul className="border-t border-ink/10">
              {[{ label: "Home", href: "/" }, ...mainNav].map((item) => (
                <li key={item.href} className="border-b border-ink/10">
                  <Link href={item.href} onClick={close} className="flex items-center justify-between py-5 font-display text-5xl leading-none">
                    {item.label}
                    <svg viewBox="0 0 24 14" className="h-3.5 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M1 7h21M16 1.5 22 7l-6 5.5" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto pt-14">
            <p className="font-heading text-3xl">{site.tagline}</p>
            <p className="mt-2 text-sm">{site.descriptor}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
