import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { TrainerBios } from "@/components/sections/Trainers";
import { FinalCTA } from "@/components/sections/FinalCTA";

const p = site.pages.trainers;

export const metadata = pageMetadata({ title: p.seoTitle, description: p.seoDescription, path: "/trainers/" });

export default function TrainersPage() {
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.text} image={p.image} />
      <TrainerBios />
      <FinalCTA />
    </>
  );
}
