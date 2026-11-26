import type { NavItem, SocialLink } from "@/lib/types";

/**
 * Site-wide settings & contact details.
 *
 * ⚠️ PLACEHOLDERS: contact details and social links were not provided, so they
 * are `null`. The UI shows a clearly marked placeholder wherever a value is
 * missing. Fill these in and the site updates everywhere automatically.
 */
export const site = {
  name: "Plei Studio",
  descriptor: "Creative Experience Studio",
  tagline: "Your table, your little world.",
  description:
    "Plei Studio is a playful, nostalgia-inspired creative clubhouse. Discover our cutlery collection — little everyday objects for imperfectly beautiful tables.",

  /** Production URL, used for SEO metadata. Set NEXT_PUBLIC_SITE_URL in your environment. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  /** Update yearly (kept static so pages can be fully prerendered). */
  copyrightYear: 2026,

  announcement: "welcome to our little world — the collection is here to explore",

  contact: {
    email: null as string | null, // PLACEHOLDER — e.g. "hello@your-domain.com"
    phone: null as string | null, // PLACEHOLDER — phone / WhatsApp number
    location: null as string | null, // PLACEHOLDER — city or studio address
  },

  socials: [
    { platform: "Instagram", handle: null, url: null }, // PLACEHOLDER
    { platform: "TikTok", handle: null, url: null }, // PLACEHOLDER
  ] as SocialLink[],

  /** Show "photo to come" tags on illustrated placeholder images. */
  showPlaceholderTags: true,
};

export const mainNav: NavItem[] = [
  { label: "Collection", href: "/collection" },
  { label: "Our Story", href: "/our-story" },
  { label: "Contact", href: "/contact" },
];

export const primarySocial = site.socials[0];
