import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Doodle } from "@/components/brand/Doodles";
import { ButtonLink } from "@/components/ui/Button";
import { Fillable } from "@/components/ui/Fillable";
import { mainNav, site } from "@/data/site";
import { SocialIcon } from "./SocialIcon";

export function SiteFooter() {
  const { email, phone, location } = site.contact;
  return (
    <footer className="edge-wobble-top relative mt-28 bg-turquoise pt-20 text-ink">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-display text-[3.6rem] leading-[0.88] sm:text-7xl">
            Your table,
            <br />
            your little world.
          </p>
          <p className="mt-6 max-w-md">
            A playful, nostalgia-inspired creative clubhouse — now setting the table with cutlery for everyday moments.
          </p>
          <div className="mt-8">
            <ButtonLink href="/collection">Explore the Collection</ButtonLink>
          </div>
        </div>

        <nav aria-labelledby="footer-explore" className="lg:col-span-2">
          <h2 id="footer-explore" className="eyebrow mb-4">
            Explore
          </h2>
          <ul className="space-y-2.5">
            <li>
              <Link href="/" className="hover:underline hover:decoration-wavy hover:underline-offset-4">
                Home
              </Link>
            </li>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline hover:decoration-wavy hover:underline-offset-4">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          <div>
            <h2 className="eyebrow mb-4">Say hi</h2>
            <ul className="space-y-2.5">
              <li>
                {email ? (
                  <a href={`mailto:${email}`} className="hover:underline hover:decoration-wavy hover:underline-offset-4">
                    {email}
                  </a>
                ) : (
                  <Fillable value={null} placeholder="[email address]" />
                )}
              </li>
              <li>
                <Fillable value={phone} placeholder="[phone / WhatsApp]" />
              </li>
              <li>
                <Fillable value={location} placeholder="[studio location]" />
              </li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow mb-4">Follow along</h2>
            <ul className="flex flex-wrap gap-3">
              {site.socials.map((s) =>
                s.url ? (
                  <li key={s.platform}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-paper px-4 py-2 transition-colors hover:bg-butter"
                    >
                      <SocialIcon platform={s.platform} />
                      {s.handle ?? s.platform}
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ) : (
                  <li key={s.platform}>
                    <span
                      className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-dashed border-ink/60 px-4 py-2"
                      title="Placeholder — add the profile URL in src/data/site.ts"
                    >
                      <SocialIcon platform={s.platform} />
                      {s.platform}
                      <span className="text-xs">(link to come)</span>
                    </span>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </div>

      <div className="shell relative mt-20">
        <Doodle name="sparkle" className="absolute -top-6 right-[8%] h-10 w-10 text-ink" fill="var(--color-butter)" strokeWidth={4} />
        <Logo className="w-full text-ink" />
      </div>

      <div className="shell mt-8">
        <div className="flex flex-col gap-2 border-t-[1.5px] border-ink py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {site.copyrightYear} {site.name} · {site.descriptor}
        </p>
        <p className="flex items-center gap-2">
          made with love & a few happy mistakes
          <Doodle name="heart" className="h-4 w-4" fill="var(--color-blush)" strokeWidth={6} />
        </p>
        </div>
      </div>
    </footer>
  );
}
