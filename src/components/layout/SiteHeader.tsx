import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/brand/Logo";
import { primarySocial } from "@/data/site";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";
import { NavList } from "./NavList";
import { SocialIcon } from "./SocialIcon";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b-[1.5px] border-ink bg-paper/95 backdrop-blur-[6px]">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="Plei Studio — home"
          className="w-[9.25rem] -rotate-2 transition-transform duration-300 ease-[var(--ease-bouncy)] hover:rotate-1 sm:w-[10.5rem]"
        >
          <Logo boxed />
        </Link>

        <div className="hidden items-center gap-4 md:flex">
          <nav aria-label="Main">
            <Suspense fallback={<NavList />}>
              <NavLinks />
            </Suspense>
          </nav>
          {/* Shown once a profile URL is set in src/data/site.ts */}
          {primarySocial.url && (
            <a
              href={primarySocial.url}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border-[1.5px] border-ink transition-colors hover:bg-butter"
              aria-label={`Plei Studio on ${primarySocial.platform} (opens in a new tab)`}
            >
              <SocialIcon platform={primarySocial.platform} />
            </a>
          )}
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
