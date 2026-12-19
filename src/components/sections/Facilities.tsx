import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

export function Facilities() {
  const intro = site.facilitiesIntro;
  return (
    <section aria-labelledby="facilities-title" className="clip-diag-top relative bg-surface pb-20 pt-28 sm:pb-28 sm:pt-36">
      <div className="container-x">
        <SectionHeading id="facilities-title" eyebrow={intro.eyebrow} title={intro.title} align="center" />
        <Stagger className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {site.facilities.map((f) => (
            <StaggerItem key={f.title}>
              <div className="group h-full rounded-3xl border border-line bg-bg p-5 transition-colors duration-300 hover:border-brand/60 sm:p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand transition-all duration-300 group-hover:scale-110 group-hover:bg-brand group-hover:text-brand-text sm:h-14 sm:w-14">
                  <Icon name={f.icon} className="h-6 w-6 sm:h-7 sm:w-7" />
                </span>
                <h3 className="display mt-5 text-2xl text-white sm:text-3xl">{f.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-400">{f.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
