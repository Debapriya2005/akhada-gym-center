"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Check, UserCheck } from "lucide-react";
import { site, type Plan } from "@/content/site";
import { cn, inr, whatsappLink } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

function planPrice(p: Plan, withPT: boolean) {
  return p.price + (withPT ? site.personalTrainingPerMonth * p.months : 0);
}

function PlanCard({ plan, withPT }: { plan: Plan; withPT: boolean }) {
  const total = planPrice(plan, withPT);
  const perMonth = Math.round(total / plan.months);
  const label = `${plan.name} plan${withPT ? ` + ${site.ui.ptFeature}` : ""} (${inr(total)})`;

  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-3xl p-7 sm:p-8",
        plan.highlight ? "glow-border bg-gradient-to-b from-surface-2 to-surface lg:-my-4 lg:py-12" : "card",
      )}
    >
      {plan.badge && (
        <p className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-text">
          {plan.badge}
        </p>
      )}
      <h3 className="display text-4xl text-white">{plan.name}</h3>
      <p className="mt-1 text-sm text-zinc-400">{plan.tagline}</p>

      <div className="mt-6 flex items-end gap-2" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <m.span
            key={total}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={cn("display text-6xl tabular-nums", plan.highlight ? "text-brand" : "text-white")}
          >
            {inr(total)}
          </m.span>
        </AnimatePresence>
        <span className="mb-2 text-sm text-zinc-400">
          / {plan.months === 1 ? site.ui.month : `${plan.months} ${site.ui.months}`}
        </span>
      </div>
      <p className="mt-1 h-5 text-sm text-zinc-400">
        {plan.months > 1 && site.ui.perMonth(inr(perMonth))}
      </p>

      <ul className="mt-6 space-y-3 border-t border-line pt-6">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-3 text-sm text-zinc-200">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
            {f}
          </li>
        ))}
        {withPT && (
          <li className="flex gap-3 text-sm font-semibold text-accent">
            <UserCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {site.ui.ptFeature}
          </li>
        )}
      </ul>

      <a
        href={whatsappLink(site.ui.joinMessage(label))}
        target="_blank"
        rel="noopener noreferrer"
        className={cn("btn mt-8 w-full", plan.highlight ? "btn-primary" : "btn-ghost")}
        aria-label={`${site.cta.join}: ${label}`}
      >
        {site.cta.join}
      </a>
    </article>
  );
}

export function PTToggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <label className="inline-flex cursor-pointer items-center gap-3 rounded-full border border-line bg-surface px-5 py-3">
        <span className="text-sm font-semibold text-white">{site.plansIntro.ptToggleLabel}</span>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          onClick={() => onChange(!on)}
          className={cn(
            "relative h-7 w-12 rounded-full transition-colors",
            on ? "bg-brand" : "bg-zinc-700",
          )}
        >
          <m.span
            layout
            transition={{ type: "spring", stiffness: 500, damping: 32 }}
            className={cn("absolute top-1 h-5 w-5 rounded-full bg-white shadow", on ? "right-1" : "left-1")}
          />
          <span className="sr-only">{site.plansIntro.ptToggleLabel}</span>
        </button>
      </label>
      <p className="text-xs text-zinc-400">{site.plansIntro.ptNote}</p>
    </div>
  );
}

export function Plans({ headingLevel = "section" }: { headingLevel?: "section" | "none" }) {
  const [withPT, setWithPT] = useState(false);
  const intro = site.plansIntro;

  return (
    <section
      id="plans"
      aria-labelledby="plans-title"
      className={cn("relative pb-20 sm:pb-28", headingLevel === "section" ? "pt-20 sm:pt-28" : "pt-12 sm:pt-16")}
    >
      <div className="container-x">
        {headingLevel === "section" ? (
          <SectionHeading id="plans-title" eyebrow={intro.eyebrow} title={intro.title} text={intro.text} align="center" />
        ) : (
          <h2 id="plans-title" className="sr-only">{intro.title}</h2>
        )}
        <div className="mb-14 flex justify-center">
          <PTToggle on={withPT} onChange={setWithPT} />
        </div>
        <Stagger className="mx-auto grid max-w-md gap-8 lg:max-w-none lg:grid-cols-3 lg:items-center lg:gap-6">
          {site.plans.map((p) => (
            <StaggerItem key={p.id} className="h-full">
              <PlanCard plan={p} withPT={withPT} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
