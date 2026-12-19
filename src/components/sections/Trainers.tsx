import Link from "next/link";
import { ArrowRight, BadgeCheck, Award } from "lucide-react";
import { site, type Trainer } from "@/content/site";
import { Img } from "@/components/ui/Img";
import { InstagramIcon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

function TrainerCard({ t }: { t: Trainer }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-line bg-surface">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Img
          src={t.image}
          alt={`${t.name}, ${t.role}`}
          width={480}
          ratio={1.25}
          sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
          className="h-full w-full object-cover grayscale-[35%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <a
          href={t.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t.name} on Instagram`}
          className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-black/50 text-white backdrop-blur transition-colors hover:bg-brand hover:text-brand-text"
        >
          <InstagramIcon size={18} />
        </a>
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{t.role}</p>
          <h3 className="display mt-1 text-4xl text-white">{t.name}</h3>
        </div>
      </div>
      <div className="space-y-2 p-5 text-sm">
        <p className="font-semibold text-white">{t.speciality}</p>
        <p className="flex items-start gap-2 text-zinc-400">
          <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
          {t.certification}
        </p>
      </div>
    </article>
  );
}

export function Trainers() {
  const intro = site.trainersIntro;
  return (
    <section aria-labelledby="trainers-title" className="py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading id="trainers-title" eyebrow={intro.eyebrow} title={intro.title} text={intro.text} className="!mb-0" />
          <Link href="/trainers/" className="btn btn-ghost shrink-0">
            {site.ui.allTrainers} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {site.trainers.slice(0, 4).map((t) => (
            <StaggerItem key={t.name}>
              <TrainerCard t={t} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/** Trainers page: every coach with full bio. */
export function TrainerBios() {
  return (
    <section aria-label="All trainers" className="py-16 sm:py-24">
      <Stagger className="container-x grid gap-6 lg:grid-cols-2">
        {site.trainers.map((t) => (
          <StaggerItem key={t.name}>
            <article className="group grid h-full overflow-hidden rounded-3xl border border-line bg-surface sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <div className="relative aspect-[4/5] overflow-hidden sm:aspect-auto">
                <Img
                  src={t.image}
                  alt={`${t.name}, ${t.role}`}
                  width={480}
                  ratio={1.25}
                  sizes="(min-width:1024px) 20vw, (min-width:640px) 40vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{t.role}</p>
                <h2 className="display mt-1 text-4xl text-white sm:text-5xl">{t.name}</h2>
                <p className="mt-1 font-semibold text-zinc-200">{t.speciality}</p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">{t.bio}</p>
                <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-bg/60 p-3">
                    <dt className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-zinc-400">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" /> {site.ui.experience}
                    </dt>
                    <dd className="mt-1 font-bold text-white">{t.experience}</dd>
                  </div>
                  <div className="rounded-xl bg-bg/60 p-3">
                    <dt className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-zinc-400">
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" /> {site.ui.certified}
                    </dt>
                    <dd className="mt-1 font-bold text-white">{t.certification}</dd>
                  </div>
                </dl>
                <a
                  href={t.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-zinc-300 hover:text-brand"
                >
                  <InstagramIcon size={18} /> {site.ui.followOnInstagram}
                </a>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
