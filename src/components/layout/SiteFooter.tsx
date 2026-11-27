import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Fillable } from "@/components/ui/Fillable";
import { mainNav, site } from "@/data/site";
import { SocialIcon } from "./SocialIcon";

const linkClass = "underline-offset-4 hover:underline";

export function SiteFooter() {
  const { email, phone, location } = site.contact;
  return (
    <footer className="bg-turquoise pt-20 text-ink">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-display text-[3.4rem] leading-[0.9] sm:text-7xl">
            Your table,
            <br />
            your little world.
          </p>
          <p className="mt-5">Beaded cutlery for everyday tables.</p>
          <div className="mt-8">
            <ButtonLink href="/collection">Explore the Collection</ButtonLink>
          </div>
        </div>

        <nav aria-labelledby="footer-explore" className="lg:col-span-2">
          <h2 id="footer-explore" className="eyebrow mb-4">
            Explore
          </h2>
          <ul className="space-y-2.5">
            {[{ label: "Home", href: "/" }, ...mainNav].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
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
                  <a href={`mailto:${email}`} className={linkClass}>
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
                      className="inline-flex items-center gap-2 rounded-full border border-ink px-4 py-2 transition-colors hover:bg-ink hover:text-paper"
                    >
                      <SocialIcon platform={s.platform} />
                      {s.handle ?? s.platform}
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ) : (
                  <li key={s.platform}>
                    <span
                      className="inline-flex items-center gap-2 rounded-full border border-dashed border-ink/50 px-4 py-2"
                      title="Placeholder: add the profile URL in src/data/site.ts"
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

      <div className="shell mt-20">
        <Logo className="w-full text-ink" />
      </div>

      <div className="shell mt-8">
        <div className="flex flex-col gap-2 border-t border-ink/30 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.name} · {site.descriptor}
          </p>
          <p>made with love & a few happy mistakes</p>
        </div>
      </div>
    </footer>
  );
}
