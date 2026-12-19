import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { Img } from "@/components/ui/Img";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

export function Programs() {
  const { programsIntro: intro, programs } = site;
  return (
    <section aria-labelledby="programs-title" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="programs-title" eyebrow={intro.eyebrow} title={intro.title} text={intro.text} />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p, i) => (
            <StaggerItem key={p.title}>
              <article className="group relative h-[26rem] overflow-hidden rounded-3xl border border-line bg-surface">
                <Img
                  src={p.image}
                  alt=""
                  width={640}
                  ratio={1.25}
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/5" />
                <span className="display absolute right-5 top-4 text-5xl text-white/15">0{i + 1}</span>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-brand text-brand-text transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-6">
                    <Icon name={p.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="display text-4xl text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">{p.description}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
