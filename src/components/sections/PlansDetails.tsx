"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Check, Minus, Plus, UserCheck, X } from "lucide-react";
import { site } from "@/content/site";
import { cn, inr, whatsappLink } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

export function ComparisonTable() {
  const { plans, planComparison } = site;
  return (
    <section aria-labelledby="compare-title" className="pb-20 sm:pb-28">
      <div className="container-x">
        <Reveal>
          <h2 id="compare-title" className="display mb-8 text-5xl text-white sm:text-6xl">
            {site.pages.plans.tableTitle}
          </h2>
        </Reveal>
        <Reveal className="overflow-x-auto rounded-3xl border border-line bg-surface" >
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <caption className="sr-only">{site.pages.plans.tableTitle}</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="sticky left-0 bg-surface p-4 font-semibold text-zinc-400 sm:p-5">
                  {site.ui.feature}
                </th>
                {plans.map((p) => (
                  <th key={p.id} scope="col" className={cn("p-4 text-center sm:p-5", p.highlight && "bg-brand/10")}>
                    <span className={cn("display block text-3xl", p.highlight ? "text-brand" : "text-white")}>{p.name}</span>
                    <span className="font-bold text-white">{inr(p.price)}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {planComparison.map((row) => (
                <tr key={row.feature} className="border-b border-line last:border-0">
                  <th scope="row" className="sticky left-0 bg-surface p-4 font-medium text-zinc-200 sm:p-5">
                    {row.feature}
                  </th>
                  {row.values.map((v, i) => (
                    <td key={i} className={cn("p-4 text-center sm:p-5", plans[i]?.highlight && "bg-brand/10")}>
                      {v === true ? (
                        <Check className="mx-auto h-5 w-5 text-brand" aria-label={site.ui.included} />
                      ) : v === false ? (
                        <X className="mx-auto h-5 w-5 text-zinc-600" aria-label={site.ui.notIncluded} />
                      ) : (
                        <span className="font-semibold text-white">{v}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="sticky left-0 bg-surface p-4 sm:p-5" />
                {plans.map((p) => (
                  <td key={p.id} className={cn("p-4 text-center sm:p-5", p.highlight && "bg-brand/10")}>
                    <a
                      href={whatsappLink(site.ui.joinMessage(`${p.name} plan (${inr(p.price)})`))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn("btn !min-h-10 !px-4 !text-xs", p.highlight ? "btn-primary" : "btn-ghost")}
                    >
                      {site.cta.join}
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

export function PTAddon() {
  const a = site.ptAddon;
  return (
    <section aria-labelledby="pt-title" className="pb-20 sm:pb-28">
      <div className="container-x">
        <Reveal className="glow-border grid gap-8 overflow-hidden rounded-3xl bg-surface p-7 sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand text-brand-text">
              <UserCheck className="h-7 w-7" aria-hidden="true" />
            </span>
            <h2 id="pt-title" className="display mt-5 text-5xl text-white">{a.title}</h2>
            <p className="mt-3">
              <span className="display text-6xl text-brand">+{inr(a.price)}</span>
              <span className="ml-2 text-zinc-400">{a.unit}</span>
            </p>
          </div>
          <div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {a.points.map((p) => (
                <li key={p} className="flex gap-3 rounded-2xl bg-bg/60 p-4 text-sm text-zinc-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <a
              href={whatsappLink(site.ui.joinMessage(a.title))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-6"
            >
              {site.ui.addPT}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section aria-labelledby="faq-title" className="pb-24 sm:pb-32">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <p className="eyebrow mb-4">{site.ui.faqEyebrow}</p>
          <h2 id="faq-title" className="display text-5xl text-white sm:text-6xl">{site.pages.plans.faqTitle}</h2>
          <p className="mt-4 text-zinc-400">{site.ui.faqHelp}</p>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-6">
            {site.ui.askOnWhatsapp}
          </a>
        </Reveal>
        <div className="space-y-3">
          {site.faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.04} className="card overflow-hidden">
                <h3>
                  <button
                    type="button"
                    id={`faq-btn-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold text-white sm:p-6 sm:text-lg"
                  >
                    {f.q}
                    <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors", isOpen ? "bg-brand text-brand-text" : "bg-white/5 text-zinc-300")}>
                      {isOpen ? <Minus className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-btn-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-5 pb-6 leading-relaxed text-zinc-400 sm:px-6">{f.a}</p>
                    </m.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
