import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/brand/Logo";
import { site, whatsappUrl } from "@/data/site";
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
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border-[1.5px] border-ink bg-ink px-4 py-2.5 text-[0.85rem] font-bold text-paper transition-[translate,box-shadow] duration-300 ease-[var(--ease-bouncy)] hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_var(--color-turquoise)] lg:inline-flex"
          >
            <SocialIcon platform="WhatsApp" className="h-4 w-4" />
            Chat with us
            <span className="sr-only">{" on WhatsApp (opens in a new tab)"}</span>
          </a>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
