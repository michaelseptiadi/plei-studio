/** Simple line icons for social platforms. */
export function SocialIcon({ platform, className = "h-5 w-5" }: { platform: string; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };
  switch (platform.toLowerCase()) {
    case "instagram":
      return (
        <svg {...common}>
          <path d="M7.5 2.8h9c2.6 0 4.6 2 4.7 4.7v9c0 2.7-2.1 4.7-4.7 4.7h-9c-2.6 0-4.7-2-4.7-4.7v-9c0-2.6 2.1-4.6 4.7-4.7Z" />
          <path d="M12 16.2a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4Z" />
          <path d="M17.4 6.6h.01" strokeWidth={2.6} />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...common}>
          <path d="M14 3c.4 2.9 2.2 4.6 5 4.9v3c-1.9 0-3.6-.6-5-1.7v6.1a5.4 5.4 0 1 1-5.4-5.4c.3 0 .6 0 .9.1v3.1a2.4 2.4 0 1 0 1.5 2.2V3H14Z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...common}>
          <path d="M3.4 20.6 4.7 16A8.6 8.6 0 1 1 8 19.4l-4.6 1.2Z" />
          <path d="M9.1 7.6c-.5 0-1 .6-1 1.4 0 2.9 3.4 6.6 6.9 6.9.8 0 1.4-.5 1.4-1l.1-.8-2-.9-.9 1c-1.3-.5-2.5-1.7-3-3l1-.9-.9-2-.8.1Z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
        </svg>
      );
  }
}
