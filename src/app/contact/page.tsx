import type { Metadata } from "next";
import { SocialIcon } from "@/components/layout/SocialIcon";
import { Photo } from "@/components/media/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { heroImages, inquiryTopics } from "@/data/content";
import { site, whatsappUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Say hi to Plei Studio. Questions about a piece, collaborations, gatherings or just hello.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact · Plei Studio", url: "/contact" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function ContactPage() {
  const channels = [
    { platform: "WhatsApp", value: site.contact.whatsapp, url: whatsappUrl },
    ...site.socials.flatMap((s) => (s.url ? [{ platform: s.platform, value: s.handle ?? s.platform, url: s.url }] : [])),
  ];

  return (
    <>
      {/* ── Intro ── */}
      <section aria-labelledby="contact-title" className="section pt-10 sm:pt-14 lg:pt-16">
        <div className="shell grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 id="contact-title" className="enter font-display text-[clamp(2.8rem,6.4vw,5.2rem)] leading-[1.25]" style={d(0)}>
              Say hi!
            </h1>
            <p className="enter mt-5 max-w-lg text-[1rem] leading-relaxed sm:text-[1.1rem]" style={d(80)}>
              Ask about a piece or a bead, plan a collab or just say hello.
            </p>
            <div className="enter mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={d(160)}>
              <ButtonLink href={whatsappUrl} external>
                Chat on WhatsApp
              </ButtonLink>
              <ButtonLink href="#ways-to-collaborate" variant="text" arrow={false}>
                Ways to work together
              </ButtonLink>
            </div>
          </div>

          <div className="enter lg:col-span-5 lg:col-start-8" style={d(160)}>
            <Photo image={heroImages.contact} sizes="(min-width: 1024px) 38vw, 100vw" className="aspect-square" priority />
          </div>
        </div>
      </section>

      {/* ── Contact information ── */}
      <section aria-labelledby="info-title" className="section">
        <div className="shell">
          <SectionHeading id="info-title" title="Where to reach us" size="md" />
          <ul className="mt-8 grid gap-x-8 md:grid-cols-3 lg:gap-x-10">
            {channels.map((c, i) => (
              <li key={c.platform} className="border-t border-ink/15" data-reveal suppressHydrationWarning style={d(i * 80)}>
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 py-6 md:block md:py-8">
                  <span className="eyebrow flex items-center gap-2 font-normal">
                    <SocialIcon platform={c.platform} className="h-4 w-4" />
                    {c.platform}
                  </span>
                  <span className="ml-auto whitespace-nowrap text-[1.05rem] underline decoration-ink/30 underline-offset-4 transition-colors group-hover:decoration-ink md:ml-0 md:mt-3 md:block">
                    {c.value}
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
        <div className="shell">
          <SectionHeading id="collab-title" title="Let's make something together." />
          <ol className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-x-10">
            {inquiryTopics.map((t, i) => (
              <li
                key={t.title}
                className="border-t border-ink/15 py-8"
                data-reveal
                suppressHydrationWarning
                style={d(i * 70)}
              >
                <span className="font-display text-[1.6rem] leading-none" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="mt-5 font-heading text-[1.35rem] leading-[1.4]">{t.title}</h3>
                <p className="mt-2 text-[0.95rem]">{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
