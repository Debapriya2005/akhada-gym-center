import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { TransformationsGrid } from "@/components/sections/Transformations";
import { Stats } from "@/components/sections/Stats";
import { FinalCTA } from "@/components/sections/FinalCTA";

const p = site.pages.transformations;

export const metadata = pageMetadata({ title: p.seoTitle, description: p.seoDescription, path: "/transformations/" });

export default function TransformationsPage() {
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.text} image={p.image} />
      <TransformationsGrid />
      <Stats />
      <FinalCTA />
    </>
  );
}
