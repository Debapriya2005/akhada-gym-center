import { Clock, Gauge } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { Img } from "@/components/ui/Img";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const intensityColor = {
  Low: "bg-sky-400/15 text-sky-300",
  Medium: "bg-yellow-400/15 text-yellow-300",
  High: "bg-accent/15 text-accent",
} as const;

export function ClassCards() {
  const intro = site.classesIntro;
  return (
    <section aria-labelledby="classes-title" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="classes-title" eyebrow={intro.eyebrow} title={intro.title} text={intro.text} />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {site.classes.map((c) => (
            <StaggerItem key={c.name}>
              <article className="group h-full overflow-hidden rounded-3xl border border-line bg-surface">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Img
                    src={c.image}
                    alt=""
                    width={640}
                    ratio={0.625}
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                  <span className="absolute bottom-0 left-5 grid h-12 w-12 translate-y-1/2 place-items-center rounded-2xl bg-brand text-brand-text">
                    <Icon name={c.icon} className="h-6 w-6" />
                  </span>
                </div>
                <div className="p-6 pt-9">
                  <h3 className="display text-3xl text-white">{c.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{c.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold uppercase tracking-wider">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-zinc-300">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {c.duration}
                    </span>
                    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1.5", intensityColor[c.intensity])}>
                      <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
                      {c.intensity} {site.ui.intensity}
                    </span>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
