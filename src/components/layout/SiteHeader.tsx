import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/brand/Logo";
import { site } from "@/data/site";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";
import { NavList } from "./NavList";
import { SocialIcon } from "./SocialIcon";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur-[6px]">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="Plei Studio home"
          className="w-[9.25rem] -rotate-2 transition-transform duration-300 ease-[var(--ease-bouncy)] hover:rotate-0 sm:w-[10.5rem]"
        >
          <Logo boxed />
        </Link>

        <div className="hidden items-center gap-4 md:flex">
          <nav aria-label="Main">
            <Suspense fallback={<NavList />}>
              <NavLinks />
            </Suspense>
          </nav>
          {/* One icon per profile that has a URL in src/data/site.ts */}
          <ul className="flex items-center gap-2">
            {site.socials
              .filter((s) => s.url)
              .map((s) => (
                <li key={s.platform}>
                  <a
                    href={s.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 transition-colors hover:bg-oat"
                    aria-label={`Plei Studio on ${s.platform} (opens in a new tab)`}
                  >
                    <SocialIcon platform={s.platform} />
                  </a>
                </li>
              ))}
          </ul>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
