"use client";

import { usePathname } from "next/navigation";
import { mainNav } from "@/data/site";
import { NavList } from "./NavList";

/** Desktop nav with active-page highlighting. */
export function NavLinks() {
  const pathname = usePathname();
  const active = mainNav.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));
  return <NavList activeHref={active?.href} />;
}
