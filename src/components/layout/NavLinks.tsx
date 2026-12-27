"use client";

import { usePathname } from "next/navigation";
import { mainNav } from "@/data/site";
import type { NavItem } from "@/lib/types";
import { NavList } from "./NavList";

/** Desktop nav with active-page highlighting. */
export function NavLinks({ items, className }: { items: NavItem[]; className?: string }) {
  const pathname = usePathname();
  const active = mainNav.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));
  return <NavList items={items} activeHref={active?.href} className={className} />;
}
