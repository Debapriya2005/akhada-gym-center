"use client";

import { useEffect, useState } from "react";
import { m } from "framer-motion";
import { Gift } from "lucide-react";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/utils";

type Left = { d: number; h: number; m: number; s: number };

function timeLeft(end: number): Left | null {
  const diff = end - Date.now();
  if (diff <= 0) return null;
  return {
    d: Math.floor(diff / 86_400_000),
    h: Math.floor((diff / 3_600_000) % 24),
    m: Math.floor((diff / 60_000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Offer strip with a live countdown. Hides itself once `offer.endsAt` has passed. */
export function OfferBanner() {
  const { offer } = site;
  const end = new Date(offer.endsAt).getTime();
  // undefined = not mounted yet (avoids hydration mismatch), null = expired
  const [left, setLeft] = useState<Left | null | undefined>(undefined);

  useEffect(() => {
    const tick = () => setLeft(timeLeft(end));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [end]);

  if (!offer.enabled || left === null) return null;

  const units: [string, number | undefined][] = [
    ["Days", left?.d],
    ["Hrs", left?.h],
    ["Min", left?.m],
    ["Sec", left?.s],
  ];

  return (
    <section id="offer" aria-label={offer.label} className="relative z-10 pt-12 sm:pt-16">
      <div className="container-x">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glow-border relative overflow-hidden rounded-3xl bg-surface p-5 sm:p-7 lg:flex lg:items-center lg:justify-between lg:gap-8"
        >
          <div aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/25 blur-3xl" />
          <div className="relative flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent text-accent-text">
              <Gift className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{offer.label}</p>
              <p className="display mt-1 text-3xl text-white sm:text-4xl">{offer.headline}</p>
              <p className="mt-1 text-sm text-zinc-400">{offer.subline}</p>
            </div>
          </div>

          <div className="relative mt-6 flex flex-col gap-4 sm:flex-row sm:items-center lg:mt-0">
            <div className="grid grid-cols-4 gap-2" role="timer" aria-live="off" aria-label="Time left on offer">
              {units.map(([label, val]) => (
                <div key={label} className="min-w-0 rounded-xl sm:min-w-[4.25rem] border border-line bg-bg px-2 py-2 text-center">
                  <span className="display block text-3xl tabular-nums text-brand sm:text-4xl">
                    {val === undefined ? "--" : pad(val)}
                  </span>
                  <span className="text-[0.65rem] font-semibold uppercase tracking-widest text-zinc-400">{label}</span>
                </div>
              ))}
            </div>
            <a
              href={whatsappLink(offer.whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent shrink-0"
            >
              {offer.cta}
            </a>
          </div>
        </m.div>
      </div>
    </section>
  );
}
