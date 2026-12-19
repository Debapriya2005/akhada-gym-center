import { site } from "@/content/site";
import { faqJsonLd, JsonLd, pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Plans } from "@/components/sections/Plans";
import { ComparisonTable, FAQ, PTAddon } from "@/components/sections/PlansDetails";
import { FinalCTA } from "@/components/sections/FinalCTA";

const p = site.pages.plans;

export const metadata = pageMetadata({ title: p.seoTitle, description: p.seoDescription, path: "/plans/" });

export default function PlansPage() {
  return (
    <>
      <JsonLd data={faqJsonLd()} />
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.text} image={p.image} />
      <Plans headingLevel="none" />
      <ComparisonTable />
      <PTAddon />
      <FAQ />
      <FinalCTA />
    </>
  );
}
