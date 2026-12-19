import { Check } from "lucide-react";
import { site } from "@/content/site";
import { Img } from "@/components/ui/Img";
import { Reveal } from "@/components/ui/Reveal";
import { TrialForm } from "./TrialForm";

export function FinalCTA() {
  const c = site.finalCta;
  return (
    <section id="free-trial" aria-labelledby="trial-title" className="grain relative isolate overflow-hidden py-20 sm:py-28">
      <Img src={c.image} alt="" width={1600} sizes="100vw" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-bg via-bg/90 to-bg/70" />
      <div aria-hidden="true" className="absolute -bottom-40 left-1/4 -z-10 h-96 w-96 rounded-full bg-brand/20 blur-[120px]" />

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <Reveal dir="left">
          <p className="eyebrow mb-5">{c.eyebrow}</p>
          <h2 id="trial-title" className="display text-[clamp(3.5rem,13vw,8rem)] text-white">
            {c.title.split(" ").map((w, i, arr) => (
              <span key={i} className={i >= arr.length - 2 ? "text-brand" : undefined}>
                {w}{" "}
              </span>
            ))}
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-zinc-300">{c.text}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {site.ui.trialPerks.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm font-semibold text-white">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-brand-text">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal dir="right" className="rounded-3xl border border-line bg-surface/90 p-6 shadow-2xl backdrop-blur sm:p-8">
          <TrialForm />
        </Reveal>
      </div>
    </section>
  );
}
