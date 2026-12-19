"use client";

import { useId, useState } from "react";
import { m } from "framer-motion";
import { ArrowRight, Calculator } from "lucide-react";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const SCALE_MIN = 14;
const SCALE_MAX = 36;

function Field({
  label,
  unit,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
          {label}
        </label>
        <div className="flex items-center gap-2">
          <input
            id={id}
            type="number"
            inputMode="numeric"
            min={min}
            max={max}
            value={Number.isNaN(value) ? "" : value}
            onChange={(e) => onChange(parseFloat(e.target.value))}
            className="field !min-h-11 w-24 text-right font-bold tabular-nums"
          />
          <span className="w-6 text-sm text-zinc-400">{unit}</span>
        </div>
      </div>
      <input
        type="range"
        aria-label={`${label} slider`}
        min={min}
        max={max}
        value={Number.isNaN(value) ? min : Math.min(max, Math.max(min, value))}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="mt-4 h-2 w-full cursor-pointer accent-[var(--brand)]"
      />
    </div>
  );
}

export function BMICalculator() {
  const { bmi } = site;
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(72);

  const valid = height >= 100 && height <= 230 && weight >= 25 && weight <= 250;
  const value = valid ? weight / (height / 100) ** 2 : null;
  const cat = value !== null ? bmi.categories.find((c) => value < c.max) ?? bmi.categories.at(-1)! : null;
  const pos = value !== null ? Math.min(100, Math.max(0, ((value - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100)) : 0;

  // Gauge segments sized by category ranges on the visible scale
  const segments = bmi.categories.map((c, i) => {
    const start = i === 0 ? SCALE_MIN : Math.min(bmi.categories[i - 1].max, SCALE_MAX);
    const end = Math.min(c.max, SCALE_MAX);
    return { ...c, w: ((end - start) / (SCALE_MAX - SCALE_MIN)) * 100 };
  });

  const message =
    value !== null && cat
      ? site.ui.bmiMessage(value.toFixed(1), cat.label, height, weight)
      : site.ui.bmiMessageEmpty;

  return (
    <section aria-labelledby="bmi-title" className="clip-diag-both relative bg-surface py-28 sm:py-36">
      <div aria-hidden="true" className="absolute right-0 top-1/4 h-80 w-80 rounded-full bg-brand/10 blur-[100px]" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2 [&>*]:min-w-0">
        <div>
          <SectionHeading id="bmi-title" eyebrow={bmi.eyebrow} title={bmi.title} text={bmi.text} className="!mb-8" />
          <Reveal delay={0.1}>
            <ul className="grid grid-cols-2 gap-3">
              {bmi.categories.map((c, i) => {
                const from = i === 0 ? null : bmi.categories[i - 1].max;
                const range = from === null ? `< ${c.max}` : i === bmi.categories.length - 1 ? `≥ ${from}` : `${from} – ${c.max}`;
                return (
                  <li key={c.label} className="flex items-center gap-3 rounded-2xl border border-line bg-bg/60 px-4 py-3">
                    <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: c.color }} aria-hidden="true" />
                    <span className="text-sm">
                      <span className="block font-semibold text-white">{c.label}</span>
                      <span className="text-zinc-400">{range}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal dir="right" className="card relative !bg-bg p-6 sm:p-8">
          <div className="mb-8 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand text-brand-text">
              <Calculator className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="display text-3xl text-white">{site.ui.bmiCardTitle}</p>
          </div>

          <div className="space-y-7">
            <Field label={site.ui.height} unit="cm" value={height} min={120} max={220} onChange={setHeight} />
            <Field label={site.ui.weight} unit="kg" value={weight} min={30} max={180} onChange={setWeight} />
          </div>

          <div className="mt-9 rounded-2xl border border-line bg-surface p-5" aria-live="polite">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">{site.ui.yourBmi}</p>
                <p className="display text-6xl tabular-nums text-white">{value !== null ? value.toFixed(1) : "--"}</p>
              </div>
              {cat && (
                <m.p
                  key={cat.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="display rounded-full px-4 py-1.5 text-2xl"
                  style={{ background: `${cat.color}22`, color: cat.color }}
                >
                  {cat.label}
                </m.p>
              )}
            </div>

            <div className="relative mt-5 pt-3">
              <div className="flex h-3 overflow-hidden rounded-full">
                {segments.map((s) => (
                  <span key={s.label} style={{ width: `${s.w}%`, background: s.color }} />
                ))}
              </div>
              {value !== null && (
                <m.span
                  aria-hidden="true"
                  className="absolute top-0 h-6 w-1.5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_white]"
                  animate={{ left: `${pos}%` }}
                  transition={{ type: "spring", stiffness: 200, damping: 24 }}
                />
              )}
            </div>
            {cat && <p className="mt-4 text-sm leading-relaxed text-zinc-300">{cat.advice}</p>}
          </div>

          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 w-full whitespace-normal text-center">
            {bmi.cta}
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
