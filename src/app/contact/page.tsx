import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ContactCards, Map } from "@/components/sections/Contact";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const p = site.pages.contact;
const c = site.contactIntro;

export const metadata = pageMetadata({ title: p.seoTitle, description: p.seoDescription, path: "/contact/" });

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.text} image={p.image} />
      <FinalCTA />
      <section aria-labelledby="visit-title" className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading id="visit-title" eyebrow={c.eyebrow} title={c.title} text={c.text} />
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
    </>
  );
}
