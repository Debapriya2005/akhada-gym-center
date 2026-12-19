import { Clock, MapPin, Navigation, Phone, Venus } from "lucide-react";
import { site } from "@/content/site";
import { telLink, whatsappLink } from "@/lib/utils";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Map({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-3xl border border-line bg-surface ${className}`}>
      <iframe
        title={`${site.ui.mapTitle}: ${site.brand.name}`}
        src={site.contact.mapEmbed}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full min-h-[22rem] w-full grayscale-[60%] invert-[90%] hue-rotate-180 contrast-[0.9]"
      />
    </div>
  );
}

export function ContactCards() {
  const c = site.contact;
  const items = [
    {
      Icon: MapPin,
      title: site.ui.address,
      body: (
        <>
          {c.addressLines.map((l) => (
            <span key={l} className="block">{l}</span>
          ))}
          {c.locality}, {c.region} {c.postalCode}
        </>
      ),
      link: { href: c.mapLink, label: site.ui.getDirections, Icon: Navigation, external: true },
    },
    {
      Icon: Phone,
      title: site.ui.callUs,
      body: c.phoneDisplay,
      link: { href: telLink(), label: site.ui.callNow, Icon: Phone, external: false },
    },
    {
      Icon: WhatsAppIcon,
      title: site.cta.whatsapp,
      body: site.ui.whatsappReply,
      link: { href: whatsappLink(), label: site.ui.chatNow, Icon: WhatsAppIcon, external: true },
    },
    {
      Icon: InstagramIcon,
      title: "Instagram",
      body: c.socials.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, "@"),
      link: { href: c.socials.instagram, label: site.ui.follow, Icon: InstagramIcon, external: true },
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map(({ Icon, title, body, link }) => (
        <div key={title} className="card flex flex-col p-5">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand">
            <Icon className="h-5 w-5" size={20} aria-hidden="true" />
          </span>
          <h3 className="display mt-4 text-2xl text-white">{title}</h3>
          <p className="mt-1 flex-1 text-sm leading-relaxed text-zinc-400">{body}</p>
          <a
            href={link.href}
            {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand hover:underline"
          >
            <link.Icon className="h-4 w-4" size={16} aria-hidden="true" />
            {link.label}
          </a>
        </div>
      ))}

      <div className="card p-5 sm:col-span-2">
        <h3 className="display flex items-center gap-2 text-2xl text-white">
          <Clock className="h-5 w-5 text-brand" aria-hidden="true" />
          {site.footer.hoursTitle}
        </h3>
        <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
          {site.hours.map((h) => (
            <div key={h.label}>
              <dt className="font-semibold text-white">{h.label}</dt>
              {h.slots.map((s) => (
                <dd key={s} className="text-zinc-400">{s}</dd>
              ))}
            </div>
          ))}
          {site.ladiesBatch.enabled && (
            <div>
              <dt className="flex items-center gap-1 font-semibold text-accent">
                <Venus className="h-3.5 w-3.5" aria-hidden="true" />
                {site.ladiesBatch.title}
              </dt>
              {site.ladiesBatch.slots.map((s) => (
                <dd key={s} className="text-zinc-400">{s}</dd>
              ))}
            </div>
          )}
        </dl>
      </div>
    </div>
  );
}

export function Contact() {
  const intro = site.contactIntro;
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="contact-title" eyebrow={intro.eyebrow} title={intro.title} text={intro.text} />
        <div className="grid gap-6 lg:grid-cols-2 [&>*]:min-w-0">
          <Reveal dir="left">
            <ContactCards />
          </Reveal>
          <Reveal dir="right" className="h-full">
            <Map className="h-full" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
