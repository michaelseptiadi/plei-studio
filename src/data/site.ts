import type { NavItem, SocialLink } from "@/lib/types";

/** Site-wide settings, contact number and social links. Edit here and the site updates everywhere. */
export const site = {
  name: "Plei Studio",
  descriptor: "Creative Experience Studio",
  tagline: "Your table, your little world.",
  description:
    "Forks, spoons, butter knives and bottle openers with colorful beaded handles, plus a library of beads to choose from. By Plei Studio, a playful creative clubhouse.",

  /** Production URL, used for SEO metadata. Set NEXT_PUBLIC_SITE_URL in your environment. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  /** Update yearly (kept static so pages can be fully prerendered). */
  copyrightYear: 2026,

  contact: {
    /** WhatsApp number as displayed. Links use the digits only (see whatsappUrl). */
    whatsapp: "+62 895 6353 91079",
  },

  socials: [
    { platform: "Instagram", handle: "@plei.studioo", url: "https://www.instagram.com/plei.studioo/" },
    { platform: "TikTok", handle: "@pleistudio", url: "https://www.tiktok.com/@pleistudio" },
  ] as SocialLink[],

};

export const mainNav: NavItem[] = [
  { label: "Collection", href: "/collection" },
  { label: "Bead Library", href: "/beads" },
  { label: "Our Story", href: "/our-story" },
  { label: "Contact", href: "/contact" },
];

export const primarySocial = site.socials[0];

/**
 * Opens a WhatsApp chat with Plei Studio, optionally with a message already typed:
 * whatsappLink("Hi!") → "https://wa.me/62895635391079?text=Hi!"
 */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const whatsappUrl = whatsappLink();
