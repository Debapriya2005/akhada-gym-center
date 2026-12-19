import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ClassCards } from "@/components/sections/ClassCards";
import { TimetableWeek } from "@/components/sections/Timetable";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FinalCTA } from "@/components/sections/FinalCTA";

const p = site.pages.classes;
const t = site.timetableIntro;

export const metadata = pageMetadata({ title: p.seoTitle, description: p.seoDescription, path: "/classes/" });

export default function ClassesPage() {
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.text} image={p.image} />
      <section aria-labelledby="week-title" className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading id="week-title" eyebrow={t.eyebrow} title={t.title} text={t.text} />
          <TimetableWeek />
        </div>
      </section>
      <ClassCards />
      <FinalCTA />
    </>
  );
}
