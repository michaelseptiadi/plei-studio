import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/brand/Logo";
import { mainNav, whatsappUrl } from "@/data/site";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";
import { NavList } from "./NavList";
import { SocialIcon } from "./SocialIcon";

const left = mainNav.slice(0, 2);
const right = mainNav.slice(2);

/**
 * The logo tag sits centered, as at the top of every catalogue page, with
 * half the pages on each side of it (a menu button on small screens).
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur-[6px]">
      <nav aria-label="Main" className="shell grid h-[4.75rem] grid-cols-[1fr_auto_1fr] items-center gap-4">
        <div className="hidden md:block">
          <Suspense fallback={<NavList items={left} />}>
            <NavLinks items={left} />
          </Suspense>
        </div>

        <Link href="/" aria-label="Plei Studio home" className="col-start-2 w-[8.25rem] sm:w-[9.25rem]">
          <Logo boxed />
        </Link>

        <div className="col-start-3 flex items-center justify-end gap-2">
          <div className="hidden md:block">
            <Suspense fallback={<NavList items={right} />}>
              <NavLinks items={right} />
            </Suspense>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 hidden h-10 w-10 place-items-center border border-ink transition-colors hover:bg-ink hover:text-paper md:grid"
            aria-label="Chat with Plei Studio on WhatsApp (opens in a new tab)"
          >
            <SocialIcon platform="WhatsApp" className="h-[1.15rem] w-[1.15rem]" />
          </a>
          <MobileNav />
        </div>
      </nav>
    </header>
  );
}
