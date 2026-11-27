import type { Metadata } from "next";
import { Sparkle } from "@/components/brand/Sparkle";
import { CircleSticker } from "@/components/brand/Sticker";
import { SocialIcon } from "@/components/layout/SocialIcon";
import { Photo } from "@/components/media/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { Fillable } from "@/components/ui/Fillable";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { heroImages, inquiryTopics } from "@/data/content";
import { site } from "@/data/site";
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
  const { email, phone, location } = site.contact;

  const channels: Array<{ label: string; color: "turquoise" | "butter" | "blush"; value: React.ReactNode; note: string }> = [
    {
      label: "Email",
      color: "turquoise",
      value: email ? (
        <a href={`mailto:${email}`} className="break-all underline underline-offset-4">
          {email}
        </a>
      ) : (
        <Fillable value={null} placeholder="[email address]" />
      ),
      note: "for questions & collabs",
    },
    {
      label: "Phone / WhatsApp",
      color: "butter",
      value: <Fillable value={phone} placeholder="[phone / WhatsApp number]" />,
      note: "for a quick hello",
    },
    {
      label: "Studio",
      color: "blush",
      value: <Fillable value={location} placeholder="[city / studio address]" />,
      note: "where the mess happens",
    },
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
            <h1 id="contact-title" className="enter mt-5 font-display text-[5rem] leading-[0.82] sm:text-[7rem] lg:text-[8rem]" style={d(80)}>
              Say <span className="highlight">hi!</span>
            </h1>
            <p className="enter mt-8 max-w-lg text-lg leading-relaxed" style={d(160)}>
              Ask about our beaded cutlery, plan a collab or just say hello.
            </p>
            <div className="enter mt-9 flex flex-wrap items-start gap-x-7 gap-y-4" style={d(240)}>
              <ButtonLink href={email ? `mailto:${email}` : null} placeholderNote="email to be added">
                Write to us
              </ButtonLink>
              <ButtonLink href="#ways-to-collaborate" variant="text" arrow={false} className="mt-2.5">
                Ways to work together
              </ButtonLink>
            </div>
          </div>

          <div className="enter relative lg:col-span-5" style={d(160)}>
            <figure className="rotate-[1.5deg]">
              <Photo image={heroImages.contact} sizes="(min-width: 1024px) 38vw, 100vw" className="frame aspect-[4/5]" priority />
              <figcaption className="mt-2 font-display text-[1.8rem] leading-none">come say hi</figcaption>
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
              <li key={c.label} className="frame flex flex-col bg-paper" data-reveal suppressHydrationWarning style={d(i * 80)}>
                <h3 className={cn("eyebrow border-b-[1.5px] border-ink px-7 py-3", BG_CLASS[c.color])}>{c.label}</h3>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-[1.15rem]">{c.value}</p>
                  <p className="mt-auto pt-6 font-display text-[1.6rem] leading-none">{c.note}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* Social */}
          <div className="mt-14 grid items-center gap-8 border-t border-ink/15 pt-12 lg:grid-cols-12" data-reveal suppressHydrationWarning>
            <div className="lg:col-span-5">
              <h3 className="font-heading text-[2.4rem] leading-none">Follow along</h3>
            </div>
            <ul className="flex flex-wrap gap-3 lg:col-span-7 lg:justify-end">
              {site.socials.map((s) => (
                <li key={s.platform}>
                  {s.url ? (
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 rounded-full border-[1.5px] border-ink bg-paper py-2.5 pl-4 pr-6 transition-[translate,box-shadow] duration-300 ease-[var(--ease-bouncy)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-pop)]"
                    >
                      <SocialIcon platform={s.platform} className="h-5 w-5" />
                      <span>
                        <span className="eyebrow block text-[0.66rem]">{s.platform}</span>
                        <span>{s.handle ?? "Visit profile"}</span>
                      </span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <span
                      className="inline-flex items-center gap-3 rounded-full border-[1.5px] border-dashed border-ink/50 bg-paper/60 py-2.5 pl-4 pr-6"
                      title="Placeholder: add the profile URL in src/data/site.ts"
                    >
                      <SocialIcon platform={s.platform} className="h-5 w-5" />
                      <span>
                        <span className="eyebrow block text-[0.66rem]">{s.platform}</span>
                        <Fillable value={s.handle} placeholder="@[handle], link to come" />
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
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
                <p className="font-display text-[2.2rem] leading-none">in your note, tell us…</p>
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
                <p className="font-display text-[3rem] leading-[0.7]" aria-hidden="true">
                  0{i + 1}
                </p>
                <h3 className="mt-6 font-heading text-[2rem] leading-[1.05]">{t.title}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed">{t.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
