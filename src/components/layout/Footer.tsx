import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { telLink, whatsappLink } from "@/lib/utils";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YoutubeIcon } from "@/components/ui/Icon";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { href: site.contact.socials.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.contact.socials.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: site.contact.socials.youtube, label: "YouTube", Icon: YoutubeIcon },
    { href: whatsappLink(), label: "WhatsApp", Icon: WhatsAppIcon },
  ].filter((s) => s.href);

  return (
    <footer className="relative overflow-hidden border-t border-line bg-[#070708] pb-28 pt-16 md:pb-10">
      <div
        aria-hidden="true"
        data-text={site.brand.logoPrimary}
        className="watermark display pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[24vw] leading-none text-white/[0.025]"
      />

      <div className="container-x relative grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400">{site.footer.about}</p>
          <ul className="mt-6 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/12 text-zinc-300 transition-colors hover:border-brand hover:bg-brand hover:text-brand-text"
                >
                  <Icon size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="display text-2xl text-white">{site.footer.quickLinksTitle}</h2>
          <ul className="mt-5 space-y-2.5">
            {site.nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-zinc-400 transition-colors hover:text-brand">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="display text-2xl text-white">{site.footer.contactTitle}</h2>
          <ul className="mt-5 space-y-4 text-sm text-zinc-400">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              <a href={site.contact.mapLink} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {site.contact.addressLines.join(", ")}, {site.contact.locality} {site.contact.postalCode}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              <a href={telLink()} className="hover:text-white">
                {site.contact.phoneDisplay}
              </a>
            </li>
            {site.contact.email && (
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <a href={`mailto:${site.contact.email}`} className="break-all hover:text-white">
                  {site.contact.email}
                </a>
              </li>
            )}
          </ul>
        </div>

        <div>
          <h2 className="display text-2xl text-white">{site.footer.hoursTitle}</h2>
          <ul className="mt-5 space-y-4 text-sm">
            {site.hours.map((h) => (
              <li key={h.label} className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">{h.label}</p>
                  {h.slots.map((s) => (
                    <p key={s} className="text-zinc-400">{s}</p>
                  ))}
                </div>
              </li>
            ))}
            {site.ladiesBatch.enabled && (
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">{site.ladiesBatch.title}</p>
                  {site.ladiesBatch.slots.map((s) => (
                    <p key={s} className="text-zinc-400">{s}</p>
                  ))}
                </div>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="container-x relative mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.brand.name}, {site.brand.city}. {site.footer.copyright}
        </p>
        <p>{site.footer.credit}</p>
      </div>
    </footer>
  );
}
