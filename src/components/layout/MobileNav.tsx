"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Doodle } from "@/components/brand/Doodles";
import { mainNav, site } from "@/data/site";

const ROTATIONS = ["-2deg", "1.5deg", "-1deg"];
const COLORS = ["bg-turquoise", "bg-butter", "bg-blush"];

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
        className="eyebrow inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-ink bg-paper px-4 py-2.5 md:hidden"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => {
          dialogRef.current?.showModal();
          setOpen(true);
        }}
      >
        Menu
        <svg viewBox="0 0 24 16" className="h-3.5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M2 3c6-1 13 0 20-.5M2 8.3c5 .6 12-.4 20 0M2 13.4c7-.6 14 .4 20-.2" />
        </svg>
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label="Site menu"
        className="menu-dialog m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto border-0 bg-paper p-0 text-ink backdrop:bg-ink/30 md:hidden"
        style={{ backgroundImage: "var(--paper-grain)" }}
      >
        <div className="shell flex min-h-full flex-col pb-10">
          <div className="flex h-[4.5rem] items-center justify-between">
            <Link href="/" onClick={close} className="w-[9.5rem]" aria-label="Plei Studio — home">
              <Logo boxed />
            </Link>
            <button
              type="button"
              onClick={close}
              className="eyebrow inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-butter px-4 py-2.5"
              autoFocus
            >
              Close
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M2.5 2.5c4 3.5 7 7 11 11M13.5 2.5c-3.5 4-7 7-11 11" />
              </svg>
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-10">
            <ul className="flex flex-col gap-5">
              <li>
                <Link href="/" onClick={close} className="font-display text-5xl leading-none">
                  Home
                </Link>
              </li>
              {mainNav.map((item, i) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    className={`inline-flex items-baseline gap-3 rounded-md border-[1.5px] border-ink px-4 pb-1 pt-2 font-display text-[3.4rem] leading-none shadow-[3px_3px_0_0_#000] ${COLORS[i % COLORS.length]}`}
                    style={{ transform: `rotate(${ROTATIONS[i % ROTATIONS.length]})` }}
                  >
                    <span className="font-body text-xs font-bold">0{i + 1}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto pt-14">
            <Doodle name="squiggle" className="mb-5 h-4 w-40 text-turquoise" strokeWidth={3} />
            <p className="font-heading text-3xl">{site.tagline}</p>
            <p className="mt-2 text-sm">{site.descriptor}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
