import type { NavItem, SocialLink } from "@/lib/types";

/** Site-wide settings, contact number and social links. Edit here and the site updates everywhere. */
export const site = {
  name: "Plei Studio",
  descriptor: "Creative Experience Studio",
  tagline: "Your table, your little world.",
  description:
    "Spoons, forks and knives with colorful beaded handles, made for everyday tables. By Plei Studio, a playful creative clubhouse.",

  /** Production URL, used for SEO metadata. Set NEXT_PUBLIC_SITE_URL in your environment. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  /** Update yearly (kept static so pages can be fully prerendered). */
  copyrightYear: 2026,

  announcement: "meet our beaded cutlery collection",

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
  { label: "Our Story", href: "/our-story" },
  { label: "Contact", href: "/contact" },
];

export const primarySocial = site.socials[0];

/** Opens a WhatsApp chat: "+62 895 6353 91079" → "https://wa.me/62895635391079" */
export const whatsappUrl = `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`;
