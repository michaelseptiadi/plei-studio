import type { Metadata } from "next";
import { Doodle, type DoodleName } from "@/components/brand/Doodles";
import { CircleSticker, Tape } from "@/components/brand/Sticker";
import { SocialIcon } from "@/components/layout/SocialIcon";
import { Polaroid } from "@/components/media/Polaroid";
import { ButtonLink } from "@/components/ui/Button";
import { Fillable } from "@/components/ui/Fillable";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { heroImages, inquiryTopics } from "@/data/content";
import { site } from "@/data/site";
import { BG_CLASS, cn } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Say hi to Plei Studio — questions about a piece, collaborations, gatherings or just hello. We'd love to hear from you.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact · Plei Studio", url: "/contact" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const includeList = [
  "which piece (or pieces) caught your eye",
  "what you're dreaming up — a gift, a gathering, a collab",
  "any timing we should know about",
  "a little bit about you!",
];

export default function ContactPage() {
  const { email, phone, location } = site.contact;

  const channels: Array<{ label: string; doodle: DoodleName; color: "turquoise" | "butter" | "blush"; value: React.ReactNode; note: string }> = [
    {
      label: "Email",
      doodle: "heart",
      color: "turquoise",
      value: email ? (
        <a href={`mailto:${email}`} className="squiggle-ink break-all">
          {email}
        </a>
      ) : (
        <Fillable value={null} placeholder="[email address]" />
      ),
      note: "best for questions & collaborations",
    },
    {
      label: "Phone / WhatsApp",
      doodle: "smile",
      color: "butter",
      value: <Fillable value={phone} placeholder="[phone / WhatsApp number]" />,
      note: "for a quick hello",
    },
    {
      label: "Studio",
      doodle: "flower",
      color: "blush",
      value: <Fillable value={location} placeholder="[city / studio address]" />,
      note: "where the magic (and the mess) happens",
    },
  ];

  return (
    <>
      {/* ── Intro ── */}
      <section aria-labelledby="contact-title" className="pb-20 pt-12 lg:pb-28 lg:pt-16">
        <div className="shell grid items-center gap-x-12 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow enter" style={d(0)}>
              contact
            </p>
            <h1 id="contact-title" className="enter mt-5 font-display text-[5.2rem] leading-[0.78] sm:text-[8rem] lg:text-[9.5rem]" style={d(90)}>
              Say hi!
              <Doodle name="arrow" className="draw-on-load ml-4 inline-block h-12 w-24 rotate-[10deg] align-middle sm:h-16 sm:w-32" strokeWidth={2.4} style={d(800)} />
            </h1>
            <p className="enter mt-8 max-w-lg text-lg leading-relaxed" style={d(200)}>
              Questions about a piece, an idea for a collaboration, a little gathering you&apos;d like to plan — or simply
              a hello. Our inbox is a friendly place, so don&apos;t be shy.
            </p>
            <div className="enter mt-9 flex flex-wrap items-center gap-x-6 gap-y-4" style={d(280)}>
              <ButtonLink href={email ? `mailto:${email}` : null} external={false} placeholderNote="email to be added">
                Write to us
              </ButtonLink>
              <ButtonLink href="#ways-to-collaborate" variant="text" arrow={false}>
                Ways to work together ↓
              </ButtonLink>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[24rem] lg:col-span-4 lg:col-start-9">
            <div className="drop" style={{ ...d(200), "--r": "4deg", transform: "rotate(var(--r))" } as React.CSSProperties}>
              <Polaroid image={heroImages.contact} caption="cake & a chat?" tape="butter" sizes="(min-width: 1024px) 28vw, 80vw" priority tagPosition="top-right" />
            </div>
            <div className="enter absolute -bottom-8 -left-8 w-28 sm:w-32" style={d(600)}>
              <CircleSticker id="contact-sticker" text="write us a note ✿ write us a note ✿ " color="turquoise" rotate={-10} center={<Doodle name="heart" className="h-8 w-8" fill="var(--color-blush)" strokeWidth={5} />} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact information ── */}
      <section aria-labelledby="info-title" className="edge-wobble-y bg-oat py-24 lg:py-28">
        <div className="shell">
          <SectionHeading id="info-title" eyebrow="find us" title="Where to reach us" size="md" />
          <ul className="mt-14 grid gap-6 md:grid-cols-3 lg:gap-8">
            {channels.map((c, i) => (
              <li key={c.label} data-reveal="pop" suppressHydrationWarning style={{ "--d": `${i * 100}ms`, "--r": `${[-1.5, 1, -1][i]}deg` } as React.CSSProperties}>
                <div
                  className={cn(
                    "card-print relative flex h-full flex-col bg-paper p-7 shadow-[var(--shadow-print)] transition-[rotate] duration-500 ease-[var(--ease-bouncy)] hover:rotate-0",
                    i === 1 ? "rotate-1" : "-rotate-1",
                  )}
                >
                  <span className={cn("grid h-14 w-14 place-items-center rounded-full border-[1.5px] border-ink", BG_CLASS[c.color])}>
                    <Doodle name={c.doodle} className="h-7 w-7" fill="var(--color-paper)" strokeWidth={5} />
                  </span>
                  <h3 className="eyebrow mt-6">{c.label}</h3>
                  <p className="mt-2 text-[1.15rem]">{c.value}</p>
                  <p className="mt-auto pt-6 font-display text-[1.6rem] leading-none text-ink/80">{c.note}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* Social */}
          <div className="mt-16 grid items-center gap-8 lg:grid-cols-12" data-reveal suppressHydrationWarning>
            <div className="lg:col-span-4">
              <h3 className="font-heading text-[2.4rem] leading-none">Follow along</h3>
              <p className="mt-3">Workshop shots, kits, little gatherings and everyday table moments.</p>
            </div>
            <ul className="flex flex-wrap gap-4 lg:col-span-8 lg:justify-end">
              {site.socials.map((s) => (
                <li key={s.platform}>
                  {s.url ? (
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-4 rounded-full border-[1.5px] border-ink bg-paper py-2.5 pl-3 pr-6 shadow-[3px_3px_0_0_#000] transition-[translate,box-shadow] hover:-translate-y-0.5 hover:shadow-[var(--shadow-print-lg)]"
                    >
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-turquoise">
                        <SocialIcon platform={s.platform} className="h-6 w-6" />
                      </span>
                      <span>
                        <span className="eyebrow block text-[0.68rem]">{s.platform}</span>
                        <span className="text-[1.05rem]">{s.handle ?? "Visit profile"}</span>
                      </span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <span
                      className="inline-flex items-center gap-4 rounded-full border-[1.5px] border-dashed border-ink/60 bg-paper/60 py-2.5 pl-3 pr-6"
                      title="Placeholder — add the profile URL in src/data/site.ts"
                    >
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-turquoise/40">
                        <SocialIcon platform={s.platform} className="h-6 w-6" />
                      </span>
                      <span>
                        <span className="eyebrow block text-[0.68rem]">{s.platform}</span>
                        <Fillable value={s.handle} placeholder="@[handle] — link to come" />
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
      <section id="ways-to-collaborate" aria-labelledby="collab-title" className="py-24 lg:py-32">
        <div className="shell grid gap-x-14 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="collab-title"
              eyebrow="collaborations & inquiries"
              title="Let's make something together."
              intro="Plei is a creative clubhouse at heart — we love meeting fellow makers, brands and curious people. Here's what you can reach out about."
            />
            <div className="relative mt-12" data-reveal suppressHydrationWarning style={{ "--reveal-rotate": "-3deg" } as React.CSSProperties}>
              <div className="lined-paper card-print relative -rotate-2 px-6 pb-8 pl-16 pt-8 shadow-[var(--shadow-print)]">
                <Tape className="-top-3 right-8" color="turquoise" rotate={6} />
                <p className="font-display text-[2.2rem] leading-none">in your note, tell us…</p>
                <ul className="mt-4 space-y-2 leading-8">
                  {includeList.map((t) => (
                    <li key={t} className="flex gap-2">
                      <Doodle name="star" className="mt-2 h-3.5 w-3.5 shrink-0" fill="var(--color-butter)" strokeWidth={7} />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-7 lg:mt-4">
            {inquiryTopics.map((t, i) => (
              <li key={t.title} data-reveal suppressHydrationWarning style={{ "--d": `${(i % 2) * 110}ms` } as React.CSSProperties} className={i % 2 === 1 ? "sm:mt-10" : undefined}>
                <div className={cn("card-print h-full p-7 shadow-[var(--shadow-print)]", BG_CLASS[t.color])}>
                  <span className="font-display text-[3rem] leading-[0.7]" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-[2rem] leading-[1.05]">{t.title}</h3>
                  <p className="mt-3 text-[0.98rem] leading-relaxed">{t.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
