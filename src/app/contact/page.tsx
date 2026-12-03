import type { Metadata } from "next";
import { Sparkle } from "@/components/brand/Sparkle";
import { CircleSticker } from "@/components/brand/Sticker";
import { SocialIcon } from "@/components/layout/SocialIcon";
import { Photo } from "@/components/media/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { heroImages, inquiryTopics } from "@/data/content";
import { site, whatsappUrl } from "@/data/site";
import { BG_CLASS, cn } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Say hi to Plei Studio. Questions about a piece, collaborations, gatherings or just hello.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact · Plei Studio", url: "/contact" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const includeList = ["the piece you love", "what you're dreaming up", "a little about you"];

export default function ContactPage() {
  const colors = ["butter", "turquoise", "blush"] as const;
  const notes: Record<string, string> = {
    WhatsApp: "for questions & collabs",
    Instagram: "see what's new",
    TikTok: "come play along",
  };
  const channels = [
    { platform: "WhatsApp", value: site.contact.whatsapp, url: whatsappUrl },
    ...site.socials.flatMap((s) => (s.url ? [{ platform: s.platform, value: s.handle ?? s.platform, url: s.url }] : [])),
  ];

  return (
    <>
      {/* ── Intro ── */}
      <section aria-labelledby="contact-title" className="pb-20 pt-10 sm:pt-14 lg:pb-28 lg:pt-20">
        <div className="shell grid items-center gap-x-14 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow enter" style={d(0)}>
              contact
            </p>
            <h1 id="contact-title" className="enter mt-5 font-display text-[4rem] leading-[0.95] sm:text-[5.6rem] lg:text-[6.4rem]" style={d(80)}>
              Say <span className="highlight">hi!</span>
            </h1>
            <p className="enter mt-8 max-w-lg text-lg leading-relaxed" style={d(160)}>
              Ask about our beaded cutlery, plan a collab or just say hello.
            </p>
            <div className="enter mt-9 flex flex-wrap items-start gap-x-7 gap-y-4" style={d(240)}>
              <ButtonLink href={whatsappUrl} external>
                Chat on WhatsApp
              </ButtonLink>
              <ButtonLink href="#ways-to-collaborate" variant="text" arrow={false} className="mt-2.5">
                Ways to work together
              </ButtonLink>
            </div>
          </div>

          <div className="enter relative lg:col-span-5" style={d(160)}>
            <figure className="rotate-[1.5deg]">
              <Photo image={heroImages.contact} sizes="(min-width: 1024px) 38vw, 100vw" className="frame aspect-[4/5]" priority />
              <figcaption className="mt-2 font-hand text-[1.15rem] leading-[1.6]">come say hi</figcaption>
            </figure>
            <div className="absolute -left-4 -top-8 w-28 sm:-left-10 sm:w-32">
              <CircleSticker id="contact-sticker" text="write us a note ✿ write us a note ✿ " color="turquoise" rotate={-10} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact information ── */}
      <section aria-labelledby="info-title" className="bg-oat py-20 lg:py-28">
        <div className="shell">
          <SectionHeading id="info-title" eyebrow="find us" title="Where to reach us" size="md" />
          <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:gap-5">
            {channels.map((c, i) => (
              <li key={c.platform} data-reveal suppressHydrationWarning style={d(i * 80)}>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="frame group flex h-full flex-col bg-paper transition-[translate,box-shadow] duration-300 ease-[var(--ease-bouncy)] hover:-translate-y-1 hover:shadow-[var(--shadow-pop)]"
                >
                  <span className={cn("eyebrow flex items-center gap-2 border-b-[1.5px] border-ink px-7 py-3", BG_CLASS[colors[i % colors.length]])}>
                    <SocialIcon platform={c.platform} className="h-4 w-4" />
                    {c.platform}
                  </span>
                  <span className="flex flex-1 flex-col p-7">
                    <span className="whitespace-nowrap text-[1.15rem] underline decoration-ink/30 underline-offset-4 transition-colors group-hover:decoration-ink">
                      {c.value}
                    </span>
                    {notes[c.platform] && <span className="mt-auto pt-6 font-hand text-[1.05rem] leading-[1.6]">{notes[c.platform]}</span>}
                  </span>
                  <span className="sr-only">{" (opens in a new tab)"}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Collaboration / inquiries ── */}
      <section id="ways-to-collaborate" aria-labelledby="collab-title" className="section">
        <div className="shell grid gap-x-14 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="collab-title"
              eyebrow="collaborations & inquiries"
              title="Let's make something together."
            />
            <div className="mt-10" data-reveal suppressHydrationWarning>
              <div className="frame bg-paper p-7">
                <p className="font-hand text-[1.4rem] leading-[1.6]">in your note, tell us…</p>
                <ul className="mt-4 space-y-2.5">
                  {includeList.map((t) => (
                    <li key={t} className="flex gap-3">
                      <Sparkle className="mt-1.5 h-3.5 w-3.5" fill="var(--color-butter)" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
            {inquiryTopics.map((t, i) => (
              <li
                key={t.title}
                className={cn("frame p-7 transition-[translate,box-shadow] duration-300 ease-[var(--ease-bouncy)] hover:-translate-y-1 hover:shadow-[var(--shadow-pop)]", BG_CLASS[t.color])}
                data-reveal
                suppressHydrationWarning
                style={d((i % 2) * 80)}
              >
                <p className="font-display text-[2.4rem] leading-[0.8]" aria-hidden="true">
                  0{i + 1}
                </p>
                <h3 className="mt-6 font-heading text-[1.6rem] leading-[1.15]">{t.title}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed">{t.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
